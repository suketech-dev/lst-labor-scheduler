const crypto = require('crypto');
const MAX_BODY_BYTES = 256 * 1024;

function checkAuth(req) {
  const secret = process.env.SYNC_SECRET || '';
  if (!secret) return true;
  const got = String((req.headers && (req.headers['x-sync-key'] || req.headers['X-Sync-Key'])) || '');
  const ba = Buffer.from(got, 'utf8'), bb = Buffer.from(secret, 'utf8');
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

const SLOT_MIN = 30;

function roundHalf(v) { return Math.round(v * 2) / 2; }

function evalScheduleMetrics(shifts, config, targetC) {
  const minFloor = Number(config.minFloorCount) || 2;
  let floorSlots = 0, ncSlots = 0, floorViolations = 0, peakViolations = 0;

  for (let t = config.workStart; t < config.workEnd; t += SLOT_MIN) {
    let fCnt = 0;
    const isOp = t >= config.opStart && t < config.opEnd;
    const isPeak = t >= config.peakStart && t < config.peakEnd;
    for (const s of shifts) {
      if (t < s.start || t >= s.end) continue;
      const inBrk = s.breakStart !== null && s.breakStart !== undefined && t >= s.breakStart && t < s.breakStart + 60;
      const inNc = (s.ncBlocks || []).some(b => t >= b.start && t < b.end);
      if (inBrk) {
        if (isPeak) peakViolations++;
      } else if (inNc) {
        ncSlots++;
        if (isPeak) peakViolations++;
      } else {
        fCnt++;
        floorSlots++;
      }
    }
    if (isOp && fCnt < minFloor) floorViolations++;
  }
  const floorHrs = roundHalf(floorSlots * 0.5);
  const ncHrs = roundHalf(ncSlots * 0.5);
  const vtiPct = targetC > 0 ? Number((((floorHrs - targetC) / targetC) * 100).toFixed(1)) : 0;
  return { floorHrs, ncHrs, vtiPct, floorViolations, peakViolations };
}

function fixPeakBreakAndNc(s, config) {
  const c = { ...s, ncBlocks: (s.ncBlocks || []).map(b => ({ ...b })) };
  if (c.breakStart !== null && c.breakStart < config.peakEnd && c.breakStart + 60 > config.peakStart) {
    const after = Math.max(config.peakEnd, c.start + 60);
    c.breakStart = after + 60 <= c.end ? after : Math.max(c.start + 60, config.peakStart - 60);
  }
  c.ncBlocks = c.ncBlocks.map(b => {
    const dur = Math.max(SLOT_MIN, b.end - b.start);
    if (b.start < config.peakEnd && b.end > config.peakStart) {
      if (config.peakEnd + dur <= c.end) return { ...b, start: config.peakEnd, end: config.peakEnd + dur };
      return { ...b, start: Math.max(c.start, config.peakStart - dur), end: config.peakStart };
    }
    return b;
  });
  return c;
}

function heuristicOptimize(shifts, config, targetC, mode) {
  const cloned = shifts.map(s => s.locked
    ? { ...s, ncBlocks: (s.ncBlocks || []).map(b => ({ ...b })) }
    : fixPeakBreakAndNc(s, config)
  );
  const unlockedIndices = cloned.map((s, i) => (s.locked ? -1 : i)).filter(i => i >= 0);
  const goalHrs = mode === 'floor_first' ? Math.max(targetC, targetC + 1) : targetC;
  const maxSteps = 24;

  for (let step = 0; step < maxSteps; step++) {
    if (!unlockedIndices.length) break;
    const m = evalScheduleMetrics(cloned, config, targetC);
    const diff = m.floorHrs - goalHrs;
    if (mode !== 'cost_save' && Math.abs(diff) <= 0.5) break;
    if (mode === 'cost_save' && diff <= 0 && m.floorViolations === 0) break;

    if (diff > 0.25) {
      // Trim 30m from longest unlocked shift edge (OPEN / MID / CLOSE)
      const idx = unlockedIndices.reduce((best, i) => {
        const len = cloned[i].end - cloned[i].start;
        const bestLen = cloned[best].end - cloned[best].start;
        return len > bestLen ? i : best;
      }, unlockedIndices[0]);
      const target = cloned[idx];
      if (target.end - target.start <= 240) break;
      if (target.type === 'OPEN') target.end -= SLOT_MIN;
      else if (target.type === 'MID') {
        if (target.end - SLOT_MIN >= Math.max(config.peakEnd, target.start + 240)) target.end -= SLOT_MIN;
        else if (target.start + SLOT_MIN <= Math.min(config.peakStart, target.end - 240)) target.start += SLOT_MIN;
        else break;
      } else {
        target.start += SLOT_MIN;
      }
    } else if (diff < -0.25) {
      // Extend 30m on shortest unlocked shift within work bounds (OPEN / MID / CLOSE)
      const idx = unlockedIndices.reduce((best, i) => {
        const len = cloned[i].end - cloned[i].start;
        const bestLen = cloned[best].end - cloned[best].start;
        return len < bestLen ? i : best;
      }, unlockedIndices[0]);
      const target = cloned[idx];
      if (target.type === 'OPEN' && target.end + SLOT_MIN <= config.workEnd) target.end += SLOT_MIN;
      else if (target.type === 'MID') {
        if (target.end + SLOT_MIN <= config.workEnd) target.end += SLOT_MIN;
        else if (target.start - SLOT_MIN >= config.workStart) target.start -= SLOT_MIN;
        else break;
      } else if (target.type === 'CLOSE' && target.start - SLOT_MIN >= config.workStart) target.start -= SLOT_MIN;
      else break;
    } else {
      break;
    }
  }

  const labelMap = {
    balanced: ['สมดุลตามเป้า (แนะนำ)', 'ปรับขอบกะและขยับเวลาพัก/NC ออกจาก Peak ให้ใกล้ Target C.'],
    cost_save: ['ประหยัดชั่วโมง', 'ลดชั่วโมงส่วนเกินเท่าที่ยังคุมหน้าร้านไม่ให้ต่ำกว่าเกณฑ์'],
    floor_first: ['เน้นหน้าร้านแน่น', 'เผื่อชั่วโมงหน้าร้านเพิ่มเล็กน้อยเพื่อความมั่นใจช่วงลูกค้าเข้า']
  };
  return {
    id: mode,
    label: labelMap[mode][0],
    mode,
    summary: labelMap[mode][1],
    metrics: evalScheduleMetrics(cloned, config, targetC),
    shifts: cloned
  };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  if (!checkAuth(req)) {
    return res.status(401).json({ ok: false, error: 'Unauthorized (invalid x-sync-key)' });
  }
  let body;
  try {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return res.status(413).json({ ok: false, error: 'Payload exceeds 256 KB limit' });
      }
      body = JSON.parse(req.body);
    } else {
      body = req.body;
      if (body && Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) {
        return res.status(413).json({ ok: false, error: 'Payload exceeds 256 KB limit' });
      }
    }
  } catch (_e) {
    return res.status(400).json({ ok: false, error: 'Invalid JSON body' });
  }
  if (!body || !body.config || !body.wfm || !Array.isArray(body.shifts) || body.shifts.length === 0) {
    return res.status(400).json({ ok: false, error: 'Invalid payload (requires config, wfm, shifts[])' });
  }

  const optUrl = (process.env.OPTIMIZER_URL || '').replace(/\/$/, '');
  if (optUrl) {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (process.env.OPTIMIZER_SECRET) headers['x-optimizer-key'] = process.env.OPTIMIZER_SECRET;
      const upstream = await fetch(`${optUrl}/optimize`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });
      if (upstream.ok) {
        const data = await upstream.json();
        return res.status(200).json({ ...data, ok: true, engine: data.engine || 'ortools-cp-sat' });
      }
    } catch (_err) {
      // Fall through cleanly to built-in heuristic solver
    }
  }

  const targetC = Number(body.wfm.targetC) || 0;
  const options = ['balanced', 'cost_save', 'floor_first'].map(m =>
    heuristicOptimize(body.shifts, body.config, targetC, m)
  );
  return res.status(200).json({
    ok: true,
    engine: 'heuristic-fallback',
    options
  });
};
