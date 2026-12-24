/* ============================================================================
   LST Labor Scheduler v3.2.0 — Ground-Up Apple iOS HIG Rebuild
   Pure Hours, Productivity, Forecast Accuracy & Coverage WFM (Zero Cost/Wage)
   ============================================================================ */

const STORAGE_KEY = 'lst_labor_scheduler_v3_state';
const CLOUD_CFG_KEY = 'lst_labor_scheduler_v3_cloud';
const SLOT_SIZE = 30;
const ROLES = ['ASM', 'SSV', 'FT', 'HL'];
const SHIFT_TYPES = ['OPEN', 'MID', 'CLOSE'];
const WEEKLY_CODES = ['OPEN', 'MID', 'CLOSE', 'PART', 'OFF'];
const SHIFT_ORDER = { OPEN: 0, MID: 1, CLOSE: 2, PART: 3 };
const DAY_LABELS = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  th: ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.']
};
const I18N = {
  en: {
    navDaily: 'Today', navWeekly: 'Weekly Roster', navForecast: 'Forecast & NC',
    navDashboard: 'KPI Analytics', navSettings: 'Settings', exportCsv: 'Export CSV',
    autoBalance: 'Auto-Balance', smartOptimize: 'Smart Optimize',
    ganttTitle: '30-Min Coverage & Shift Timeline', shiftsTitle: 'Daily Shifts (OPEN → MID → CLOSE)',
    addShift: 'Add Shift', leaveSetup: 'Staff Leave', addStaff: 'Add Staff',
    leaveHint: 'Tap days where staff are unavailable / on leave',
    forecastTitle: '7-Day Demand Forecast & Accuracy (FA%)',
    scorecardTitle: '5-KPI Store Health Scorecard'
  },
  th: {
    navDaily: 'จัดกะวันนี้', navWeekly: 'ตารางสัปดาห์', navForecast: 'Forecast & NC%',
    navDashboard: 'KPI Analytics', navSettings: 'ตั้งค่าสาขา', exportCsv: 'ส่งออก CSV',
    autoBalance: 'ปรับ VTI อัตโนมัติ', smartOptimize: 'Smart Optimize',
    ganttTitle: 'ตารางครอบคลุมหน้าร้านราย 30 นาที (Gantt)', shiftsTitle: 'รายการกะวันนี้ (OPEN → MID → CLOSE)',
    addShift: 'เพิ่มกะ', leaveSetup: 'วันลาพนักงาน', addStaff: 'เพิ่มพนักงาน',
    leaveHint: 'แตะวันที่พนักงานลาหรือไม่สะดวกเข้ากะ',
    forecastTitle: 'พยากรณ์ยอดขาย 7 วัน & ความแม่นยำ (FA%)',
    scorecardTitle: 'สรุปสุขภาพ 5 KPI หลักของสาขา'
  }
};

const DEFAULT_STATE = {
  config: {
    storeName: 'Little Walk Rattanathibet',
    manpowerDaily: 4,
    minFloorCount: 2,
    opStart: 390,     // 06:30
    opEnd: 1050,      // 17:30
    workStart: 360,   // 06:00
    workEnd: 1080,    // 18:00
    peakStart: 510,   // 08:30
    peakEnd: 570,     // 09:30
    vtiTarget: 0,
    vtiTolerance: 3.0,
    ncBudgetPct: 8.0
  },
  selectedDayIdx: 0,
  wfm: { adt: 210, ipts: 1.80, iplh: 11.8, targetC: 32.0 },
  shifts: [
    { role: 'ASM', type: 'OPEN', start: 360, end: 900, breakStart: 600, ncBlocks: [{ label: 'Opening', start: 360, end: 390 }], locked: false, aiAssigned: false },
    { role: 'HL',  type: 'OPEN', start: 360, end: 900, breakStart: 630, ncBlocks: [{ label: 'Opening', start: 360, end: 390 }], locked: false, aiAssigned: false },
    { role: 'FT',  type: 'MID',  start: 480, end: 960, breakStart: 690, ncBlocks: [], locked: false, aiAssigned: false },
    { role: 'SSV', type: 'CLOSE', start: 540, end: 1080, breakStart: 750, ncBlocks: [{ label: 'Closing', start: 1050, end: 1080 }], locked: false, aiAssigned: false }
  ],
  employees: [
    { id: 'emp-1', name: 'Staff ASM', role: 'ASM', maxWeeklyHrs: 48 },
    { id: 'emp-2', name: 'Staff SSV', role: 'SSV', maxWeeklyHrs: 48 },
    { id: 'emp-3', name: 'Staff FT',  role: 'FT',  maxWeeklyHrs: 48 },
    { id: 'emp-4', name: 'Staff HL 1', role: 'HL', maxWeeklyHrs: 40 },
    { id: 'emp-5', name: 'Staff HL 2', role: 'HL', maxWeeklyHrs: 40 }
  ],
  weeklyRoster: {
    'emp-1': ['OPEN', 'OPEN', 'OFF', 'OPEN', 'OPEN', 'OPEN', 'OPEN'],
    'emp-2': ['CLOSE', 'OFF', 'CLOSE', 'CLOSE', 'CLOSE', 'CLOSE', 'CLOSE'],
    'emp-3': ['OPEN', 'MID', 'OPEN', 'OFF', 'MID', 'OPEN', 'OPEN'],
    'emp-4': ['MID', 'CLOSE', 'OPEN', 'CLOSE', 'OFF', 'CLOSE', 'CLOSE'],
    'emp-5': ['OFF', 'CLOSE', 'MID', 'OPEN', 'CLOSE', 'OFF', 'OFF']
  },
  weeklyUnavailable: {},
  dailyForecast: [
    { adt: 210, actualAdt: 205, ipts: 1.80, iplh: 11.8, targetC: 32.0 },
    { adt: 205, actualAdt: 212, ipts: 1.80, iplh: 11.8, targetC: 31.5 },
    { adt: 215, actualAdt: null, ipts: 1.80, iplh: 11.8, targetC: 33.0 },
    { adt: 220, actualAdt: null, ipts: 1.80, iplh: 11.8, targetC: 33.5 },
    { adt: 245, actualAdt: null, ipts: 1.85, iplh: 11.8, targetC: 38.5 },
    { adt: 265, actualAdt: null, ipts: 1.90, iplh: 12.0, targetC: 42.0 },
    { adt: 255, actualAdt: null, ipts: 1.90, iplh: 12.0, targetC: 40.5 }
  ],
  scenarios: {}
};

// Runtime UI State
let currentLang = 'en';
let currentTab = 'daily';
let weeklyRoleFilter = 'ALL';
let mobileWeeklyMode = 'day';
let mobileSelectedDay = 0;
let dashSortKey = 'scheduledHrs';
let dashSortAsc = false;
let clipboardShiftCode = null;
let undoStack = [];
let redoStack = [];
let pendingConfirmAction = null;
let pendingToastAction = null;
let toastTimer = null;
let lastFocusedBeforeModal = null;
let latestOptimizeOptions = [];
let chartInstances = {};
let cloudCfg = { storeId: 'little-walk', syncKey: '', autoSync: false, version: 0 };
let cloudStatus = 'local'; // local | synced | syncing | offline | conflict
let state = loadState();

// ============================================================================
// UTILITIES & NORMALIZATION
// ============================================================================
const clone = (o) => JSON.parse(JSON.stringify(o));
const escapeHtml = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const csvCell = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
const toHHMM = (m) => m == null || isNaN(m) ? '--:--' : `${String(Math.floor(Math.max(0, m) / 60)).padStart(2, '0')}:${String(Math.max(0, m) % 60).padStart(2, '0')}`;
const fromHHMM = (str, fb) => { if (!str || !str.includes(':')) return fb; const [h, m] = str.split(':').map(Number); return isNaN(h) || isNaN(m) ? fb : h * 60 + m; };
const roundHalf = (n) => Math.round(n * 2) / 2;
const isKeyholder = (role) => role === 'ASM' || role === 'SSV';
const getShiftHrsByType = (code) => (code === 'OPEN' || code === 'MID' || code === 'CLOSE') ? 8 : (code === 'PART' ? 6 : 0);
const isInNc = (s, t) => Array.isArray(s.ncBlocks) && s.ncBlocks.some(b => t >= b.start && t < b.end);
const dayLabel = (i) => (DAY_LABELS[currentLang] || DAY_LABELS.en)[i] || '';

function calcForecastAccuracy(forecastAdt, actualAdt) {
  const f = Number(forecastAdt), a = Number(actualAdt);
  if (!isFinite(a) || a <= 0 || !isFinite(f)) return null;
  return Math.max(0, (1 - Math.abs(a - f) / a) * 100);
}

function getOrderedShifts(list = state.shifts) {
  return list.map((s, idx) => ({ s, idx })).sort((a, b) => {
    const oa = SHIFT_ORDER[a.s.type] ?? 9;
    const ob = SHIFT_ORDER[b.s.type] ?? 9;
    return oa !== ob ? oa - ob : a.s.start - b.s.start || a.idx - b.idx;
  });
}

function normalizeState(raw) {
  const p = raw && typeof raw === 'object' ? raw : {};
  const cfg = Object.assign({}, DEFAULT_STATE.config, p.config || {});
  cfg.manpowerDaily = Math.max(1, Math.min(20, parseInt(cfg.manpowerDaily, 10) || 4));
  cfg.minFloorCount = Math.max(1, Math.min(10, parseInt(cfg.minFloorCount, 10) || 2));
  cfg.ncBudgetPct = Math.max(0, Math.min(50, Number(cfg.ncBudgetPct) || 0));
  cfg.vtiTolerance = Math.max(0, Number(cfg.vtiTolerance) || 0);
  if (cfg.opEnd <= cfg.opStart) { cfg.opStart = DEFAULT_STATE.config.opStart; cfg.opEnd = DEFAULT_STATE.config.opEnd; }
  if (cfg.workEnd <= cfg.workStart) { cfg.workStart = DEFAULT_STATE.config.workStart; cfg.workEnd = DEFAULT_STATE.config.workEnd; }
  if (cfg.peakEnd <= cfg.peakStart) { cfg.peakStart = DEFAULT_STATE.config.peakStart; cfg.peakEnd = DEFAULT_STATE.config.peakEnd; }

  const shifts = Array.isArray(p.shifts) && p.shifts.length ? p.shifts.map(s => ({
    role: ROLES.includes(s.role) ? s.role : 'HL',
    type: SHIFT_TYPES.includes(s.type) ? s.type : 'OPEN',
    start: Math.max(cfg.workStart, Math.min(cfg.workEnd - SLOT_SIZE, Number(s.start) || cfg.workStart)),
    end: Math.min(cfg.workEnd, Math.max(cfg.workStart + SLOT_SIZE, Number(s.end) || cfg.workEnd)),
    breakStart: (s.breakStart === null || s.breakStart === undefined || s.breakStart === '') ? null : Number(s.breakStart),
    ncBlocks: Array.isArray(s.ncBlocks) ? s.ncBlocks.map(b => ({ label: String(b.label || 'NC'), start: Number(b.start) || cfg.workStart, end: Number(b.end) || (cfg.workStart + SLOT_SIZE) })) : [],
    locked: Boolean(s.locked),
    aiAssigned: Boolean(s.aiAssigned)
  })) : clone(DEFAULT_STATE.shifts);

  const employees = Array.isArray(p.employees) && p.employees.length ? p.employees.map((e, i) => ({
    id: String(e.id || `emp-${i + 1}`),
    name: String(e.name || `Staff ${i + 1}`),
    role: ROLES.includes(e.role) ? e.role : 'HL',
    maxWeeklyHrs: Math.max(8, Math.min(60, Number(e.maxWeeklyHrs) || 40))
  })) : clone(DEFAULT_STATE.employees);

  const weeklyRoster = {};
  const weeklyUnavailable = {};
  employees.forEach(e => {
    const r = p.weeklyRoster && Array.isArray(p.weeklyRoster[e.id]) ? p.weeklyRoster[e.id] : [];
    weeklyRoster[e.id] = Array.from({ length: 7 }, (_, i) => WEEKLY_CODES.includes(r[i]) ? r[i] : 'OFF');
    const u = p.weeklyUnavailable && Array.isArray(p.weeklyUnavailable[e.id]) ? p.weeklyUnavailable[e.id] : [];
    weeklyUnavailable[e.id] = Array.from({ length: 7 }, (_, i) => Boolean(u[i]));
  });

  const dailyForecast = Array.isArray(p.dailyForecast) && p.dailyForecast.length === 7 ? p.dailyForecast.map(d => ({
    adt: Math.max(0, Number(d.adt) || 0),
    actualAdt: (d.actualAdt === null || d.actualAdt === undefined || d.actualAdt === '') ? null : Math.max(0, Number(d.actualAdt) || 0),
    ipts: Math.max(0.1, Number(d.ipts) || 1.8),
    iplh: Math.max(0.1, Number(d.iplh) || 11.8),
    targetC: Math.max(0, Number(d.targetC) || 0)
  })) : clone(DEFAULT_STATE.dailyForecast);

  return {
    config: cfg,
    selectedDayIdx: Math.max(0, Math.min(6, parseInt(p.selectedDayIdx, 10) || 0)),
    wfm: Object.assign({}, DEFAULT_STATE.wfm, p.wfm || {}),
    shifts, employees, weeklyRoster, weeklyUnavailable, dailyForecast,
    scenarios: p.scenarios && typeof p.scenarios === 'object' ? p.scenarios : {}
  };
}

function loadState() {
  try {
    const savedCloud = localStorage.getItem(CLOUD_CFG_KEY);
    if (savedCloud) cloudCfg = Object.assign(cloudCfg, JSON.parse(savedCloud));
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeState(JSON.parse(saved));
  } catch (_e) {}
  return normalizeState(DEFAULT_STATE);
}

function saveState(skipCloud = false) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_e) {}
  if (!skipCloud && cloudCfg.autoSync && cloudCfg.storeId) pushToCloud(true);
}

function pushUndoSnapshot() {
  undoStack.push(clone(state));
  if (undoStack.length > 30) undoStack.shift();
  redoStack = [];
  updateUndoButtons();
}

function updateUndoButtons() {
  const u = document.getElementById('btn-undo'), r = document.getElementById('btn-redo');
  if (u) u.disabled = undoStack.length === 0;
  if (r) r.disabled = redoStack.length === 0;
}

function undo() {
  if (!undoStack.length) return;
  redoStack.push(clone(state));
  state = normalizeState(undoStack.pop());
  saveState(); syncInputs(); initThemeAndOffline();
  renderAll(); updateUndoButtons();
  showToast('Undone');
}

function redo() {
  if (!redoStack.length) return;
  undoStack.push(clone(state));
  state = normalizeState(redoStack.pop());
  saveState(); syncInputs(); renderAll(); updateUndoButtons();
  showToast('Redone');
}

// ============================================================================
// CORE WFM & GUARDRAILS EVALUATORS
// ============================================================================
function clampShiftChildren(s) {
  if (s.breakStart !== null) {
    if (s.breakStart < s.start) s.breakStart = s.start;
    if (s.breakStart + 60 > s.end) s.breakStart = Math.max(s.start, s.end - 60);
    if (s.end - s.start < 60) s.breakStart = null;
  }
  s.ncBlocks = (s.ncBlocks || []).map(b => {
    const st = Math.max(s.start, Math.min(s.end - SLOT_SIZE, b.start));
    const en = Math.min(s.end, Math.max(st + SLOT_SIZE, b.end));
    return { ...b, start: st, end: en };
  });
}

function evaluateSchedule(shifts = state.shifts, cfg = state.config, wfm = state.wfm) {
  let floorSlots = 0, ncSlots = 0, peakViolations = 0, floorViolations = 0;
  const slots = [];
  for (let t = cfg.workStart; t < cfg.workEnd; t += SLOT_SIZE) {
    const isPeak = t >= cfg.peakStart && t < cfg.peakEnd;
    const isOp = t >= cfg.opStart && t < cfg.opEnd;
    let flr = 0;
    shifts.forEach(s => {
      if (t < s.start || t >= s.end) return;
      const onBrk = s.breakStart !== null && t >= s.breakStart && t < s.breakStart + 60;
      const onNc = isInNc(s, t);
      if (onBrk) { if (isPeak) peakViolations++; }
      else if (onNc) { ncSlots++; if (isPeak) peakViolations++; }
      else { flr++; floorSlots++; }
    });
    if (isOp && flr < cfg.minFloorCount) floorViolations++;
    slots.push({ t, isPeak, isOp, flr });
  }

  const floorHrs = floorSlots * 0.5;
  const ncHrs = ncSlots * 0.5;
  const totalPaidHrs = floorHrs + ncHrs;
  const targetC = Number(wfm.targetC) || 0;
  const vtiHrs = floorHrs - targetC;
  const vtiPct = targetC > 0 ? (vtiHrs / targetC) * 100 : 0;
  const actualIplh = totalPaidHrs > 0 ? ((Number(wfm.adt) || 0) * (Number(wfm.ipts) || 0)) / totalPaidHrs : 0;
  const ncPct = totalPaidHrs > 0 ? (ncHrs / totalPaidHrs) * 100 : 0;
  const hasOpenKh = shifts.some(s => isKeyholder(s.role) && s.start <= cfg.opStart);
  const hasCloseKh = shifts.some(s => isKeyholder(s.role) && s.end >= cfg.opEnd);

  const violations = [];
  if (!hasOpenKh) violations.push('Missing OPEN Keyholder (ASM/SSV)');
  if (!hasCloseKh) violations.push('Missing CLOSE Keyholder (ASM/SSV)');
  if (peakViolations > 0) violations.push(`${peakViolations} Peak Break/NC collision(s)`);
  if (floorViolations > 0) violations.push(`${floorViolations} slot(s) below min floor (${cfg.minFloorCount})`);

  const vtiStatus = Math.abs(vtiPct - cfg.vtiTarget) <= cfg.vtiTolerance ? 'green' : (Math.abs(vtiPct - cfg.vtiTarget) <= cfg.vtiTolerance * 2 ? 'amber' : 'red');
  return { floorHrs, ncHrs, totalPaidHrs, targetC, vtiHrs, vtiPct, vtiStatus, actualIplh, ncPct, peakViolations, floorViolations, hasOpenKh, hasCloseKh, violations, slots };
}

function evaluateWeeklyDay(dIdx) {
  let headcount = 0, totalHrs = 0, hasOpenKh = false, hasCloseKh = false;
  state.employees.forEach(emp => {
    const code = (state.weeklyRoster[emp.id] || [])[dIdx] || 'OFF';
    if (code === 'OFF') return;
    headcount++;
    totalHrs += getShiftHrsByType(code);
    if (isKeyholder(emp.role) && (code === 'OPEN' || code === 'MID')) hasOpenKh = true;
    if (isKeyholder(emp.role) && (code === 'CLOSE' || code === 'MID')) hasCloseKh = true;
  });
  return { headcount, totalHrs, hasOpenKh, hasCloseKh };
}

function evaluateWeeklyGuardrails() {
  const restIssues = [], noOffIssues = [], unavailClashes = [], overCapIssues = [], cellFlags = {};
  state.employees.forEach(emp => {
    const plan = state.weeklyRoster[emp.id] || Array(7).fill('OFF');
    const unav = state.weeklyUnavailable[emp.id] || Array(7).fill(false);
    let hrs = 0;
    for (let d = 0; d < 7; d++) {
      hrs += getShiftHrsByType(plan[d]);
      if (unav[d] && plan[d] !== 'OFF') {
        unavailClashes.push({ empId: emp.id, name: emp.name, dayIdx: d, shift: plan[d] });
        cellFlags[`${emp.id}:${d}`] = { ...(cellFlags[`${emp.id}:${d}`] || {}), unavail: true };
      }
      if (d < 6 && plan[d] === 'CLOSE' && plan[d + 1] === 'OPEN') {
        restIssues.push({ empId: emp.id, name: emp.name, fromDay: d, toDay: d + 1 });
        cellFlags[`${emp.id}:${d + 1}`] = { ...(cellFlags[`${emp.id}:${d + 1}`] || {}), rest: true };
      }
    }
    if (plan.every(c => c !== 'OFF')) noOffIssues.push({ empId: emp.id, name: emp.name });
    if (hrs > emp.maxWeeklyHrs) overCapIssues.push({ empId: emp.id, name: emp.name, hrs, max: emp.maxWeeklyHrs });
  });
  return { restIssues, noOffIssues, unavailClashes, overCapIssues, cellFlags, totalCount: restIssues.length + noOffIssues.length + unavailClashes.length + overCapIssues.length };
}

function evaluateFiveKpis() {
  const daily = evaluateSchedule();
  const guard = evaluateWeeklyGuardrails();
  const c = state.config;
  const faVals = state.dailyForecast.map(d => calcForecastAccuracy(d.adt, d.actualAdt)).filter(v => v !== null);
  const avgFa = faVals.length ? faVals.reduce((a, b) => a + b, 0) / faVals.length : null;

  const k1 = {
    id: 'VTI%', val: `${daily.vtiPct > 0 ? '+' : ''}${daily.vtiPct.toFixed(1)}%`, target: `±${c.vtiTolerance.toFixed(1)}%`,
    status: daily.vtiStatus,
    tip: daily.vtiStatus === 'green' ? 'Floor hours aligned to Target C.' : (daily.vtiHrs > 0 ? `Over target by ${daily.vtiHrs.toFixed(1)}h — run Auto-Balance.` : `Short ${Math.abs(daily.vtiHrs).toFixed(1)}h — add or extend a shift.`)
  };
  const iplhOk = daily.actualIplh >= (Number(state.wfm.iplh) || 0) * 0.97;
  const k2 = {
    id: 'IPLH', val: daily.actualIplh.toFixed(2), target: `≥ ${Number(state.wfm.iplh).toFixed(1)}`,
    status: iplhOk ? 'green' : 'amber',
    tip: iplhOk ? 'Productivity meets store standard.' : 'Trim excess hours or NC blocks to lift IPLH.'
  };
  const ncOk = daily.ncPct <= c.ncBudgetPct;
  const k3 = {
    id: 'NC%', val: `${daily.ncPct.toFixed(1)}%`, target: `≤ ${c.ncBudgetPct.toFixed(1)}%`,
    status: ncOk ? 'green' : 'red',
    tip: ncOk ? 'Non-customer time within budget.' : `NC exceeds budget by ${(daily.ncPct - c.ncBudgetPct).toFixed(1)}%.`
  };
  const faStatus = avgFa === null ? 'amber' : (avgFa >= 90 ? 'green' : (avgFa >= 85 ? 'amber' : 'red'));
  const k4 = {
    id: 'FA%', val: avgFa === null ? '—' : `${avgFa.toFixed(1)}%`, target: '≥ 90.0%',
    status: faStatus,
    tip: avgFa === null ? 'Enter Actual ADT in Forecast tab to track FA%.' : (avgFa >= 90 ? 'Demand forecast accuracy on target.' : 'Recalibrate daily ADT assumptions.')
  };
  const totalIssues = daily.violations.length + guard.totalCount;
  const k5 = {
    id: 'Compliance', val: totalIssues === 0 ? '100%' : `${totalIssues} issue${totalIssues > 1 ? 's' : ''}`, target: '0 violations',
    status: totalIssues === 0 ? 'green' : (daily.violations.length > 0 ? 'red' : 'amber'),
    tip: totalIssues === 0 ? 'Keyholder, Peak, Rest & Leave checks passed.' : 'Resolve highlighted Guardrails or Peak warnings.'
  };
  const list = [k1, k2, k3, k4, k5];
  const greenCount = list.filter(x => x.status === 'green').length;
  return { list, greenCount };
}

// ============================================================================
// ACTIONS (DAILY, WEEKLY, FORECAST, SCENARIOS, OPTIMIZER)
// ============================================================================
function selectForecastDay(dIdx) {
  state.selectedDayIdx = dIdx;
  const d = state.dailyForecast[dIdx];
  if (d) state.wfm = { adt: d.adt, ipts: d.ipts, iplh: d.iplh, targetC: d.targetC };
  saveState(); syncInputs(); renderAll();
}

function onWfmInput(source) {
  const adt = Math.max(0, parseFloat(document.getElementById('wfm-adt').value) || 0);
  const ipts = Math.max(0.1, parseFloat(document.getElementById('wfm-ipts').value) || 1.8);
  const iplh = Math.max(0.1, parseFloat(document.getElementById('wfm-iplh').value) || 11.8);
  let targetC = Math.max(0, parseFloat(document.getElementById('wfm-target').value) || 0);
  if (source === 'driver') {
    targetC = roundHalf((adt * ipts) / iplh);
    document.getElementById('wfm-target').value = targetC;
  }
  state.wfm = { adt, ipts, iplh, targetC };
  const df = state.dailyForecast[state.selectedDayIdx];
  if (df) { df.adt = adt; df.ipts = ipts; df.iplh = iplh; df.targetC = targetC; }
  saveState(); renderAll();
}

function updateShiftField(idx, field, val) {
  const s = state.shifts[idx]; if (!s) return;
  pushUndoSnapshot();
  if (field === 'start' || field === 'end') {
    s[field] = Number(val);
    if (s.end <= s.start) s.end = Math.min(state.config.workEnd, s.start + SLOT_SIZE);
    clampShiftChildren(s);
  } else if (field === 'breakStart') {
    s.breakStart = val === '' ? null : Number(val);
    clampShiftChildren(s);
  } else {
    s[field] = val;
  }
  s.aiAssigned = false;
  saveState(); renderAll();
}

function toggleShiftLock(idx) {
  const s = state.shifts[idx]; if (!s) return;
  pushUndoSnapshot();
  s.locked = !s.locked;
  saveState(); renderAll();
}

function addShift() {
  pushUndoSnapshot();
  const c = state.config;
  state.shifts.push({ role: 'HL', type: 'MID', start: Math.max(c.workStart, 480), end: Math.min(c.workEnd, 960), breakStart: 690, ncBlocks: [], locked: false, aiAssigned: false });
  saveState(); renderAll();
}

function removeShift(idx) {
  if (state.shifts.length <= 1) return showToast('Keep at least 1 shift');
  pushUndoSnapshot();
  state.shifts.splice(idx, 1);
  saveState(); renderAll();
}

function addNcBlock(idx) {
  const s = state.shifts[idx]; if (!s) return;
  pushUndoSnapshot();
  const st = Math.max(s.start, state.config.peakEnd);
  const en = Math.min(s.end, st + 60);
  s.ncBlocks.push({ label: 'Back-of-House', start: Math.min(st, s.end - SLOT_SIZE), end: Math.max(en, Math.min(s.end, st + SLOT_SIZE)) });
  clampShiftChildren(s);
  saveState(); renderAll();
}

function removeNcBlock(sIdx, nIdx) {
  const s = state.shifts[sIdx]; if (!s) return;
  pushUndoSnapshot();
  s.ncBlocks.splice(nIdx, 1);
  saveState(); renderAll();
}

function autoBalanceVTI() {
  const c = state.config;
  const desired = state.wfm.targetC * (1 + c.vtiTarget / 100);
  let diffSlots = Math.round((desired - evaluateSchedule().floorHrs) * 2);
  if (diffSlots === 0) return showToast('VTI already balanced');
  pushUndoSnapshot();
  const prio = state.shifts
    .map((s, idx) => ({ idx, locked: Boolean(s.locked), score: s.role === 'HL' ? 0 : (s.role === 'FT' ? 1 : 2) }))
    .filter(x => !x.locked)
    .sort((a, b) => a.score - b.score)
    .map(x => x.idx);
  let rem = Math.abs(diffSlots), guard = 0;
  while (rem > 0 && guard++ < 80) {
    let changed = false;
    for (const i of prio) {
      if (rem <= 0) break;
      const s = state.shifts[i];
      if (diffSlots < 0) {
        if (s.type === 'OPEN' && s.end - SLOT_SIZE >= Math.max(c.peakEnd, s.start + 240)) { s.end -= SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
        else if (s.type === 'MID' && s.end - SLOT_SIZE >= Math.max(c.peakEnd, s.start + 240)) { s.end -= SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
        else if (s.type === 'MID' && s.start + SLOT_SIZE <= Math.min(c.peakStart, s.end - 240)) { s.start += SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
        else if (s.type === 'CLOSE' && s.start + SLOT_SIZE <= Math.min(c.peakEnd, s.end - 240)) { s.start += SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
      } else {
        if (s.type === 'CLOSE' && s.start - SLOT_SIZE >= c.workStart) { s.start -= SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
        else if (s.type === 'MID' && s.end + SLOT_SIZE <= c.workEnd) { s.end += SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
        else if (s.type === 'MID' && s.start - SLOT_SIZE >= c.workStart) { s.start -= SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
        else if (s.type === 'OPEN' && s.end + SLOT_SIZE <= c.workEnd) { s.end += SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
      }
    }
    if (!changed) break;
  }
  saveState(); renderAll();
  showToast('VTI auto-balanced', 'Undo', undo);
}

// Weekly Actions
function setWeeklyRoleFilter(role) {
  weeklyRoleFilter = role;
  document.querySelectorAll('#weekly-role-filter button').forEach(b => b.classList.toggle('active', b.getAttribute('data-role') === role));
  renderWeekly();
}

function setMobileWeeklyMode(mode) {
  mobileWeeklyMode = mode;
  const dBtn = document.getElementById('mview-day-btn'), mBtn = document.getElementById('mview-my-btn'), sel = document.getElementById('mobile-my-staff');
  if (dBtn) dBtn.classList.toggle('active', mode === 'day');
  if (mBtn) mBtn.classList.toggle('active', mode === 'my');
  if (sel) sel.classList.toggle('hidden', mode !== 'my');
  renderWeekly();
}

function toggleLeaveDrawer() {
  const el = document.getElementById('leave-drawer');
  if (el) el.classList.toggle('hidden');
}

function toggleUnavailable(empId, dayIdx) {
  pushUndoSnapshot();
  if (!state.weeklyUnavailable[empId]) state.weeklyUnavailable[empId] = Array(7).fill(false);
  state.weeklyUnavailable[empId][dayIdx] = !state.weeklyUnavailable[empId][dayIdx];
  saveState(); renderAll();
}

function autoFixUnavailableClashes() {
  const g = evaluateWeeklyGuardrails();
  if (!g.unavailClashes.length) return showToast('No leave clashes found');
  pushUndoSnapshot();
  g.unavailClashes.forEach(c => { state.weeklyRoster[c.empId][c.dayIdx] = 'OFF'; });
  saveState(); renderAll();
  showToast(`Fixed ${g.unavailClashes.length} leave clash(es)`, 'Undo', undo);
}

function updateWeeklyCell(empId, dIdx, val) {
  pushUndoSnapshot();
  if (!state.weeklyRoster[empId]) state.weeklyRoster[empId] = Array(7).fill('OFF');
  state.weeklyRoster[empId][dIdx] = val;
  saveState(); renderAll();
}

function handleWeeklyCellKey(e, empId, dIdx, rowIdx) {
  const keyMap = { '1': 'OPEN', '2': 'MID', '3': 'CLOSE', '4': 'PART', '0': 'OFF' };
  if (keyMap[e.key]) {
    e.preventDefault();
    updateWeeklyCell(empId, dIdx, keyMap[e.key]);
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
    clipboardShiftCode = (state.weeklyRoster[empId] || [])[dIdx] || 'OFF';
    showToast(`Copied ${clipboardShiftCode}`);
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && clipboardShiftCode) {
    e.preventDefault();
    updateWeeklyCell(empId, dIdx, clipboardShiftCode);
    return;
  }
  let nr = rowIdx, nc = dIdx;
  if (e.key === 'ArrowRight') nc = Math.min(6, dIdx + 1);
  else if (e.key === 'ArrowLeft') nc = Math.max(0, dIdx - 1);
  else if (e.key === 'ArrowDown') nr = rowIdx + 1;
  else if (e.key === 'ArrowUp') nr = Math.max(0, rowIdx - 1);
  else return;
  const target = document.querySelector(`select[data-wrow="${nr}"][data-wcol="${nc}"]`);
  if (target) { e.preventDefault(); target.focus(); }
}

function addEmployee() {
  pushUndoSnapshot();
  const id = `emp-${Date.now().toString(36)}`;
  state.employees.push({ id, name: `Staff ${state.employees.length + 1}`, role: 'HL', maxWeeklyHrs: 40 });
  state.weeklyRoster[id] = ['OPEN', 'OPEN', 'OFF', 'CLOSE', 'CLOSE', 'OFF', 'OFF'];
  state.weeklyUnavailable[id] = Array(7).fill(false);
  saveState(); renderAll();
}

function updateEmployee(idx, field, val) {
  const emp = state.employees[idx]; if (!emp) return;
  pushUndoSnapshot();
  emp[field] = val;
  saveState(); renderAll();
}

function removeEmployee(idx) {
  if (state.employees.length <= 1) return showToast('Keep at least 1 staff member');
  const emp = state.employees[idx];
  openConfirmModal('Remove Staff?', `Remove "${emp.name}" from the weekly roster?`, () => {
    pushUndoSnapshot();
    delete state.weeklyRoster[emp.id];
    delete state.weeklyUnavailable[emp.id];
    state.employees.splice(idx, 1);
    saveState(); renderAll();
  });
}

// Forecast Actions
function updateForecastCell(dIdx, field, val) {
  const d = state.dailyForecast[dIdx]; if (!d) return;
  if (field === 'actualAdt') d.actualAdt = val === '' ? null : Math.max(0, Number(val) || 0);
  else {
    d[field] = Math.max(field === 'adt' ? 0 : 0.1, Number(val) || 0);
    d.targetC = roundHalf((d.adt * d.ipts) / d.iplh);
  }
  if (dIdx === state.selectedDayIdx) state.wfm = { adt: d.adt, ipts: d.ipts, iplh: d.iplh, targetC: d.targetC };
  saveState(); syncInputs(); renderAll();
}

function recalcAllForecast() {
  state.dailyForecast.forEach(d => { d.targetC = roundHalf((d.adt * d.ipts) / d.iplh); });
  const cur = state.dailyForecast[state.selectedDayIdx];
  if (cur) state.wfm = { adt: cur.adt, ipts: cur.ipts, iplh: cur.iplh, targetC: cur.targetC };
  saveState(); syncInputs(); renderAll();
  showToast('Recalculated all 7 days');
}

function onNcBudgetChange(v) {
  state.config.ncBudgetPct = Math.max(0, Math.min(50, parseFloat(v) || 0));
  saveState(); renderAll();
}

// Settings & Scenarios
function syncInputs() {
  const c = state.config, w = state.wfm;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('cfg-name', c.storeName);
  setVal('cfg-manpower', c.manpowerDaily);
  setVal('cfg-min-floor', c.minFloorCount);
  setVal('cfg-op-start', toHHMM(c.opStart));
  setVal('cfg-op-end', toHHMM(c.opEnd));
  setVal('cfg-work-start', toHHMM(c.workStart));
  setVal('cfg-work-end', toHHMM(c.workEnd));
  setVal('cfg-peak-start', toHHMM(c.peakStart));
  setVal('cfg-peak-end', toHHMM(c.peakEnd));
  setVal('cfg-vti-target', c.vtiTarget);
  setVal('cfg-vti-tol', c.vtiTolerance);
  setVal('cfg-nc-budget', c.ncBudgetPct);
  setVal('wfm-adt', w.adt);
  setVal('wfm-ipts', w.ipts);
  setVal('wfm-iplh', w.iplh);
  setVal('wfm-target', w.targetC);
}

function onConfigChange() {
  const c = state.config;
  const getVal = (id) => (document.getElementById(id) || {}).value;
  c.storeName = (getVal('cfg-name') || '').trim() || 'My Store';
  c.manpowerDaily = Math.max(1, Math.min(20, parseInt(getVal('cfg-manpower'), 10) || 4));
  c.minFloorCount = Math.max(1, Math.min(10, parseInt(getVal('cfg-min-floor'), 10) || 2));
  c.vtiTarget = parseFloat(getVal('cfg-vti-target')) || 0;
  c.vtiTolerance = Math.max(0, parseFloat(getVal('cfg-vti-tol')) || 0);
  const opS = fromHHMM(getVal('cfg-op-start'), c.opStart), opE = fromHHMM(getVal('cfg-op-end'), c.opEnd);
  const wS = fromHHMM(getVal('cfg-work-start'), c.workStart), wE = fromHHMM(getVal('cfg-work-end'), c.workEnd);
  const pS = fromHHMM(getVal('cfg-peak-start'), c.peakStart), pE = fromHHMM(getVal('cfg-peak-end'), c.peakEnd);
  if (opE > opS) { c.opStart = opS; c.opEnd = opE; }
  if (wE > wS) { c.workStart = wS; c.workEnd = wE; }
  if (pE > pS) { c.peakStart = pS; c.peakEnd = pE; }
  state.shifts.forEach(s => {
    s.start = Math.max(c.workStart, Math.min(c.workEnd - SLOT_SIZE, s.start));
    s.end = Math.min(c.workEnd, Math.max(s.start + SLOT_SIZE, s.end));
    clampShiftChildren(s);
  });
  saveState(); renderAll();
}

function saveScenario() {
  const input = document.getElementById('scenario-name');
  const name = (input && input.value || '').trim();
  if (!name) return showToast('Enter a plan name first');
  state.scenarios[name] = {
    employees: clone(state.employees),
    weeklyRoster: clone(state.weeklyRoster),
    weeklyUnavailable: clone(state.weeklyUnavailable || {}),
    dailyForecast: clone(state.dailyForecast),
    ncBudgetPct: state.config.ncBudgetPct
  };
  if (input) input.value = '';
  saveState(); renderScenarioOptions();
  showToast(`Saved "${name}"`);
}

function loadScenario() {
  const name = (document.getElementById('scenario-select') || {}).value;
  const sc = state.scenarios[name];
  if (!sc) return showToast('Select a saved plan');
  pushUndoSnapshot();
  state.employees = clone(sc.employees);
  state.weeklyRoster = clone(sc.weeklyRoster);
  state.weeklyUnavailable = clone(sc.weeklyUnavailable || {});
  state.dailyForecast = clone(sc.dailyForecast);
  state.config.ncBudgetPct = sc.ncBudgetPct ?? state.config.ncBudgetPct;
  state = normalizeState(state);
  saveState(); syncInputs(); renderAll();
  showToast(`Loaded "${name}"`);
}

function requestDeleteScenario() {
  const name = (document.getElementById('scenario-select') || {}).value;
  if (!state.scenarios[name]) return showToast('No plan selected');
  openConfirmModal('Delete Plan?', `Delete "${name}" permanently?`, () => {
    delete state.scenarios[name];
    saveState(); renderScenarioOptions();
    showToast(`Deleted "${name}"`);
  });
}

function renderScenarioOptions() {
  const sel = document.getElementById('scenario-select'); if (!sel) return;
  const names = Object.keys(state.scenarios || {});
  sel.innerHTML = names.length
    ? names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('')
    : '<option value="">-- No saved plans --</option>';
}

// ============================================================================
// RENDERING
// ============================================================================
function renderAll() {
  const sName = document.getElementById('sidebar-store-name'), mSub = document.getElementById('mobile-store-sub');
  if (sName) sName.textContent = state.config.storeName;
  if (mSub) mSub.textContent = state.config.storeName;
  renderDaily();
  renderWeekly();
  renderForecast();
  renderDashboard();
  renderScenarioOptions();
  updateKpiHealthPill();
  updateCloudPill();
}

function updateKpiHealthPill() {
  const { list, greenCount } = evaluateFiveKpis();
  const dot = document.getElementById('sidebar-kpi-dot');
  const score = document.getElementById('sidebar-kpi-score');
  const ring = document.getElementById('sidebar-kpi-ring');
  const hasRed = list.some(k => k.status === 'red');
  const hex = hasRed ? 'var(--danger)' : (greenCount === 5 ? 'var(--success)' : 'var(--warning)');
  if (dot) dot.className = `w-1.5 h-1.5 rounded-full shrink-0 ${hasRed ? 'bg-[var(--danger)]' : (greenCount === 5 ? 'bg-[var(--success)]' : 'bg-[var(--warning)]')}`;
  if (score) score.textContent = `${greenCount}/5`;
  if (ring) {
    const circ = 97.4;
    ring.setAttribute('stroke', hex);
    ring.setAttribute('stroke-dashoffset', (circ * (1 - greenCount / 5)).toFixed(1));
  }
}

function buildTimeOpts(selected, allowNull = false, minT = state.config.workStart, maxT = state.config.workEnd) {
  let h = allowNull ? `<option value="" ${selected === null ? 'selected' : ''}>No Break</option>` : '';
  for (let t = minT; t <= maxT; t += SLOT_SIZE) {
    h += `<option value="${t}" ${selected === t ? 'selected' : ''}>${toHHMM(t)}</option>`;
  }
  return h;
}

function renderDaily() {
  const c = state.config, res = evaluateSchedule();
  const pillsEl = document.getElementById('daily-day-pills');
  if (pillsEl) {
    pillsEl.innerHTML = DAY_LABELS[currentLang].map((d, i) => `
      <button type="button" onclick="selectForecastDay(${i})" class="px-2.5 py-1 rounded-lg text-xs font-semibold transition ${i === state.selectedDayIdx ? 'bg-[var(--accent)] text-white shadow-xs' : 'bg-[var(--surface-2)] text-[var(--fg-2)] hover:bg-[var(--surface-hover)]'}">${d}</button>
    `).join('');
  }

  const peakBadge = document.getElementById('peak-badge');
  if (peakBadge) peakBadge.textContent = `Peak ${toHHMM(c.peakStart)}–${toHHMM(c.peakEnd)}`;

  const badgeDaily = document.getElementById('badge-daily');
  if (badgeDaily) {
    if (res.violations.length > 0) {
      badgeDaily.className = 'px-1.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--danger)] text-white';
      badgeDaily.textContent = String(res.violations.length);
    } else badgeDaily.className = 'hidden';
  }

  const dHead = document.getElementById('desktop-daily-heading');
  const dMeta = document.getElementById('desktop-daily-meta');
  if (dHead) dHead.textContent = `${currentLang === 'th' ? 'ตารางกะประจำวัน' : "Today's Schedule"} • ${dayLabel(state.selectedDayIdx)}`;
  if (dMeta) dMeta.textContent = `${state.config.storeName} • ${toHHMM(c.opStart)}–${toHHMM(c.opEnd)}`;

  // 5-Tile Sculpted iOS 18 KPI Hero Cards
  const statusHex = (st) => st === 'green' ? 'var(--success)' : (st === 'red' ? 'var(--danger)' : 'var(--warning)');
  const statusPill = (st) => st === 'green' ? 'bg-[var(--success-bg)] text-[var(--success-text)]' : (st === 'red' ? 'bg-[var(--danger-bg)] text-[var(--danger-text)]' : 'bg-[var(--warning-bg)] text-[var(--warning-text)]');
  const kpiGrid = document.getElementById('daily-kpi-grid');
  if (kpiGrid) {
    const ncPctRatio = c.ncBudgetPct > 0 ? Math.min(100, Math.round((res.ncPct / c.ncBudgetPct) * 100)) : 0;
    const iplhSt = res.actualIplh >= state.wfm.iplh * 0.97 ? 'green' : 'amber';
    const ncSt = res.ncPct <= c.ncBudgetPct ? 'green' : 'red';
    const tiles = [
      { label: 'Target C.', val: `${res.targetC.toFixed(1)}h`, sub: `ADT ${state.wfm.adt} • IPTs ${state.wfm.ipts}`, accent: 'var(--accent)', badge: 'Ideal', badgeCls: 'bg-[var(--accent-bg)] text-[var(--accent-text)]' },
      { label: 'Floor Hours', val: `${res.floorHrs.toFixed(1)}h`, sub: `Total Paid ${res.totalPaidHrs.toFixed(1)}h`, accent: 'var(--indigo)', badge: `${state.shifts.length} shifts`, badgeCls: 'bg-[var(--indigo-bg)] text-[var(--indigo)]' },
      { label: 'Actual IPLH', val: res.actualIplh.toFixed(2), sub: `Target ≥ ${Number(state.wfm.iplh).toFixed(1)}`, accent: statusHex(iplhSt), badge: iplhSt === 'green' ? 'On Pace' : 'Below', badgeCls: statusPill(iplhSt) },
      { label: 'NC% Share', val: `${res.ncPct.toFixed(1)}%`, sub: `Budget ≤ ${c.ncBudgetPct.toFixed(1)}%`, accent: statusHex(ncSt), badge: ncSt === 'green' ? 'OK' : 'Over', badgeCls: statusPill(ncSt), bar: ncPctRatio },
      { label: 'VTI%', val: `${res.vtiPct > 0 ? '+' : ''}${res.vtiPct.toFixed(1)}%`, sub: `${res.vtiHrs >= 0 ? '+' : ''}${res.vtiHrs.toFixed(1)}h vs Target`, accent: statusHex(res.vtiStatus), badge: res.vtiStatus === 'green' ? 'Balanced' : (res.vtiHrs > 0 ? 'Over' : 'Short'), badgeCls: statusPill(res.vtiStatus) }
    ];
    kpiGrid.innerHTML = tiles.map(k => `
      <div class="kpi-hero px-3.5 py-3" style="--kpi-accent:${k.accent}">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-semibold text-[var(--muted)]">${k.label}</span>
          <span class="px-1.5 py-0.5 rounded-full text-[11px] font-bold ${k.badgeCls}">${k.badge}</span>
        </div>
        <div class="text-[22px] font-extrabold tracking-[-0.03em] text-[var(--fg)] tabular-nums mt-1 leading-none">${k.val}</div>
        <div class="text-[11px] font-medium text-[var(--muted)] tabular-nums mt-1.5 truncate">${k.sub}</div>
        ${k.bar !== undefined ? `<div class="mt-2 h-1.5 rounded-full bg-black/[0.06] overflow-hidden"><div class="h-full rounded-full" style="width:${k.bar}%;background:${k.accent}"></div></div>` : ''}
      </div>
    `).join('');
  }

  // Compact Validation Strip
  const statusEl = document.getElementById('daily-status-bar');
  if (statusEl) {
    if (res.violations.length === 0) {
      statusEl.innerHTML = `<div class="rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] px-3.5 py-2 text-xs font-semibold text-[var(--success-text)] flex items-center justify-between">
        <span>✓ All daily coverage rules passed (Keyholder covered, 0 Peak collisions, Floor ≥ ${c.minFloorCount})</span>
        <span class="tabular-nums">${state.shifts.length} shifts</span>
      </div>`;
    } else {
      statusEl.innerHTML = `<div class="rounded-xl bg-[var(--danger-bg)] border border-[var(--danger-border)] px-3.5 py-2 text-xs font-semibold text-[var(--danger-text)] flex flex-wrap items-center gap-2">
        <span>⚠ Attention:</span> ${res.violations.map(v => `<span class="px-2 py-0.5 rounded-full bg-white/80">${escapeHtml(v)}</span>`).join('')}
      </div>`;
    }
  }

  // Gantt Timeline (ordered OPEN > MID > CLOSE)
  const ganttEl = document.getElementById('gantt-container');
  const ordered = getOrderedShifts();
  if (ganttEl) {
    const hdr = res.slots.map(sl => `<th class="text-[11px] font-semibold text-center px-0.5 py-1 ${sl.isPeak ? 'bg-[var(--warning-bg)] text-[var(--warning-text)]' : 'text-[var(--muted)]'}">${sl.t % 60 === 0 ? String(sl.t / 60).padStart(2, '0') : ''}</th>`).join('');
    const cntRow = res.slots.map(sl => {
      const low = sl.isOp && sl.flr < c.minFloorCount;
      return `<td class="text-center text-[11px] font-bold tabular-nums py-1 ${low ? 'bg-[var(--danger-bg)] text-[var(--danger-text)]' : (sl.isPeak ? 'bg-[var(--warning-bg)] text-[var(--fg)]' : 'text-[var(--fg-2)]')}">${sl.flr}</td>`;
    }).join('');
    const rows = ordered.map(({ s }) => {
      const barClr = s.type === 'OPEN' ? 'gantt-open' : (s.type === 'MID' ? 'gantt-mid' : 'gantt-close');
      const dotClr = s.type === 'OPEN' ? 'bg-[var(--teal)]' : (s.type === 'MID' ? 'bg-[var(--amber)]' : 'bg-[var(--indigo)]');
      const cells = res.slots.map(sl => {
        if (sl.t < s.start || sl.t >= s.end) return `<td class="p-0.5 ${sl.isPeak ? 'bg-[var(--warning-bg)]' : ''}"><div class="gantt-pill bg-[var(--surface-2)]"></div></td>`;
        const onBrk = s.breakStart !== null && sl.t >= s.breakStart && sl.t < s.breakStart + 60;
        const onNc = isInNc(s, sl.t);
        if (onBrk) return `<td class="p-0.5"><div class="gantt-pill border border-dashed ${sl.isPeak ? 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger-text)]' : 'border-[var(--teal)] bg-white text-[var(--teal)]'}">BRK</div></td>`;
        if (onNc) return `<td class="p-0.5"><div class="gantt-pill border ${sl.isPeak ? 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger-text)]' : 'border-[var(--warning)] bg-[var(--warning-bg)] text-[var(--warning-text)]'}">NC</div></td>`;
        return `<td class="p-0.5"><div class="gantt-pill ${barClr}">FLR</div></td>`;
      }).join('');
      return `<tr><td class="pr-2.5 py-1 text-xs font-bold text-[var(--fg)] whitespace-nowrap"><span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full ${dotClr}"></span>${s.type} <span class="px-1.5 py-0.5 rounded-md bg-black/[0.05] text-[var(--fg-2)] text-[11px] font-bold">${s.role}</span>${s.locked ? '<span class="text-[var(--accent-text)]" title="Locked">●</span>' : ''}</span></td>${cells}</tr>`;
    }).join('');
    ganttEl.innerHTML = `<table class="w-full min-w-[640px] border-collapse"><thead><tr><th class="text-left text-[11px] font-semibold text-[var(--muted)] pr-2">Staff</th>${hdr}</tr></thead><tbody>${rows}<tr class="border-t border-black/[0.08]"><td class="pr-2 py-1 text-[11px] font-bold text-[var(--muted)]">Floor Count</td>${cntRow}</tr></tbody></table>`;
  }

  // 2-Column Shift Cards (OPEN > MID > CLOSE)
  const listEl = document.getElementById('shift-editor-list');
  if (listEl) {
    listEl.innerHTML = ordered.map(({ s, idx }) => {
      const accent = s.type === 'OPEN' ? 'bg-[var(--teal)]' : (s.type === 'MID' ? 'bg-[var(--amber)]' : 'bg-[var(--indigo)]');
      const paid = Math.max(0, (s.end - s.start) / 60 - (s.breakStart !== null ? 1 : 0));
      const ncs = (s.ncBlocks || []).map((b, nIdx) => `
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--warning-bg)] border border-[var(--warning-border)] text-[11px] font-semibold text-[var(--warning-text)] tabular-nums">
          ${escapeHtml(b.label)} ${toHHMM(b.start)}–${toHHMM(b.end)}
          <button type="button" onclick="removeNcBlock(${idx},${nIdx})" aria-label="Remove NC" class="ml-0.5 text-[var(--danger-text)] font-bold">×</button>
        </span>
      `).join('');
      return `
        <article class="ios-card ios-card-lift p-3.5 space-y-2.5 ${s.locked ? 'ring-1 ring-[var(--accent)]' : ''}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-2 h-6 rounded-full ${accent}"></span>
              <select aria-label="Shift Type" onchange="updateShiftField(${idx},'type',this.value)" class="ios-input font-bold text-xs py-1">
                ${SHIFT_TYPES.map(tp => `<option value="${tp}" ${s.type === tp ? 'selected' : ''}>${tp}</option>`).join('')}
              </select>
              <select aria-label="Role" onchange="updateShiftField(${idx},'role',this.value)" class="ios-input font-bold text-xs py-1">
                ${ROLES.map(r => `<option value="${r}" ${s.role === r ? 'selected' : ''}>${r}</option>`).join('')}
              </select>
              <span class="px-2 py-0.5 rounded-full bg-black/[0.05] text-[var(--fg-2)] text-[11px] font-bold tabular-nums">${paid.toFixed(1)}h</span>
              ${s.aiAssigned ? '<span class="px-1.5 py-0.5 rounded-md bg-[var(--accent-bg)] text-[var(--accent-text)] text-[11px] font-bold">AI</span>' : ''}
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="toggleShiftLock(${idx})" aria-pressed="${s.locked}" title="${s.locked ? 'Unlock shift' : 'Lock shift for Optimizer'}" class="ios-btn text-[11px] px-2.5 min-h-[28px] ${s.locked ? 'ios-btn-primary' : 'ios-btn-secondary'}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.locked ? '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' : '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>'}</svg>
                <span>${s.locked ? 'Locked' : 'Lock'}</span>
              </button>
              <button type="button" onclick="removeShift(${idx})" aria-label="Delete Shift" title="Remove shift" class="ios-btn ios-btn-secondary px-2 min-h-[28px] text-[var(--danger-text)] hover:bg-[var(--danger-bg)]">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
              </button>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <label class="text-[11px] font-semibold text-[var(--muted)]">Start
              <select onchange="updateShiftField(${idx},'start',this.value)" class="ios-input w-full mt-0.5 tabular-nums">${buildTimeOpts(s.start, false, c.workStart, c.workEnd - SLOT_SIZE)}</select>
            </label>
            <label class="text-[11px] font-semibold text-[var(--muted)]">End
              <select onchange="updateShiftField(${idx},'end',this.value)" class="ios-input w-full mt-0.5 tabular-nums">${buildTimeOpts(s.end, false, c.workStart + SLOT_SIZE, c.workEnd)}</select>
            </label>
            <label class="text-[11px] font-semibold text-[var(--muted)]">Break (1h)
              <select onchange="updateShiftField(${idx},'breakStart',this.value)" class="ios-input w-full mt-0.5 tabular-nums">${buildTimeOpts(s.breakStart, true, s.start, Math.max(s.start, s.end - 60))}</select>
            </label>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-black/[0.06]">
            ${ncs || '<span class="text-[11px] text-[var(--muted)]">No NC blocks</span>'}
            <button type="button" onclick="addNcBlock(${idx})" class="ml-auto text-[11px] font-semibold text-[var(--accent-text)] hover:underline">+ Add NC</button>
          </div>
        </article>
      `;
    }).join('');
  }
}

function renderWeekly() {
  const dayStats = Array.from({ length: 7 }, (_, d) => evaluateWeeklyDay(d));
  const guard = evaluateWeeklyGuardrails();
  const weeklyTarget = state.dailyForecast.reduce((a, d) => a + (d.targetC || 0), 0);
  const totalScheduled = dayStats.reduce((a, d) => a + d.totalHrs, 0);
  const vtiPct = weeklyTarget > 0 ? ((totalScheduled - weeklyTarget) / weeklyTarget) * 100 : 0;
  const khFail = dayStats.filter(d => !d.hasOpenKh || !d.hasCloseKh).length;

  const badgeW = document.getElementById('badge-weekly');
  if (badgeW) {
    const cnt = guard.totalCount + khFail;
    if (cnt > 0) { badgeW.className = 'px-1.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--warning)] text-white'; badgeW.textContent = String(cnt); }
    else badgeW.className = 'hidden';
  }

  const kpiEl = document.getElementById('weekly-kpi-grid');
  if (kpiEl) {
    kpiEl.innerHTML = `
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Weekly Target C.</div><div class="text-xl font-bold tabular-nums mt-0.5">${weeklyTarget.toFixed(1)}h</div></div>
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Scheduled Hours</div><div class="text-xl font-bold tabular-nums mt-0.5">${totalScheduled.toFixed(1)}h</div></div>
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Weekly VTI%</div><div class="text-xl font-bold tabular-nums mt-0.5 ${Math.abs(vtiPct) <= state.config.vtiTolerance ? 'text-[var(--success-text)]' : 'text-[var(--warning-text)]'}">${vtiPct > 0 ? '+' : ''}${vtiPct.toFixed(1)}%</div></div>
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Guardrail Issues</div><div class="text-xl font-bold tabular-nums mt-0.5 ${guard.totalCount + khFail === 0 ? 'text-[var(--success-text)]' : 'text-[var(--danger-text)]'}">${guard.totalCount + khFail}</div></div>
    `;
  }

  const gBanner = document.getElementById('weekly-guardrails-banner');
  if (gBanner) {
    if (guard.totalCount === 0) {
      gBanner.innerHTML = `<div class="rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] px-3.5 py-2 text-xs font-semibold text-[var(--success-text)]">✓ Labor Rule Guardrails passed: 0 Rest issues, 0 Leave clashes, all staff have ≥ 1 day off.</div>`;
    } else {
      gBanner.innerHTML = `<div class="rounded-xl bg-[var(--warning-bg)] border border-[var(--warning-border)] px-3.5 py-2.5 text-xs font-semibold text-[var(--warning-text)] flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span>⚠ Guardrails:</span>
          ${guard.restIssues.length ? `<span class="px-2 py-0.5 rounded-full bg-white">CLOSE→OPEN Rest: ${guard.restIssues.length}</span>` : ''}
          ${guard.noOffIssues.length ? `<span class="px-2 py-0.5 rounded-full bg-white">0 Day Off: ${guard.noOffIssues.length}</span>` : ''}
          ${guard.unavailClashes.length ? `<span class="px-2 py-0.5 rounded-full bg-[var(--danger-bg)] text-[var(--danger-text)]">Leave Clash: ${guard.unavailClashes.length}</span>` : ''}
          ${guard.overCapIssues.length ? `<span class="px-2 py-0.5 rounded-full bg-white">Over Max Hrs: ${guard.overCapIssues.length}</span>` : ''}
        </div>
        ${guard.unavailClashes.length ? '<button type="button" onclick="autoFixUnavailableClashes()" class="ios-btn ios-btn-primary text-xs min-h-[28px] py-1">Auto-Fix Clashes</button>' : ''}
      </div>`;
    }
  }

  // Leave matrix
  const lm = document.getElementById('leave-matrix');
  if (lm) {
    lm.innerHTML = `<table class="w-full text-xs border-collapse"><thead><tr><th class="text-left p-1.5 text-[var(--muted)]">Staff</th>${DAY_LABELS[currentLang].map(d => `<th class="p-1.5 text-center text-[var(--muted)]">${d}</th>`).join('')}</tr></thead><tbody>
      ${state.employees.map(emp => {
        const u = state.weeklyUnavailable[emp.id] || Array(7).fill(false);
        return `<tr class="border-t border-black/[0.06]"><td class="p-1.5 font-semibold">${escapeHtml(emp.name)}</td>${u.map((isOff, d) => `<td class="p-1 text-center"><button type="button" onclick="toggleUnavailable('${escapeHtml(emp.id)}',${d})" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${isOff ? 'bg-[var(--danger)] text-white' : 'bg-[var(--surface-2)] text-[var(--muted)]'}">${isOff ? 'Leave' : 'Avail'}</button></td>`).join('')}</tr>`;
      }).join('')}
    </tbody></table>`;
  }

  // Desktop Matrix
  const tbl = document.getElementById('weekly-table');
  const visibleEmps = state.employees.map((e, i) => ({ e, i })).filter(({ e }) => weeklyRoleFilter === 'ALL' || e.role === weeklyRoleFilter);
  const cntEl = document.getElementById('weekly-table-count');
  if (cntEl) cntEl.textContent = `${visibleEmps.length} / ${state.employees.length} staff`;

  const codePill = (v) => v === 'OPEN' ? 'bg-[var(--teal)] text-white border-[var(--teal)]' : (v === 'MID' ? 'bg-[var(--amber)] text-white border-[var(--amber)]' : (v === 'CLOSE' ? 'bg-[var(--indigo)] text-white border-[var(--indigo)]' : (v === 'PART' ? 'bg-[var(--accent-bg)] text-[var(--accent-text)] border-[var(--accent-border)]' : 'bg-[var(--surface-2)] text-[var(--muted)] border-black/[0.08]')));
  if (tbl) {
    const body = visibleEmps.map(({ e: emp, i: idx }, vRow) => {
      const plan = state.weeklyRoster[emp.id] || Array(7).fill('OFF');
      const hrs = plan.reduce((a, c) => a + getShiftHrsByType(c), 0);
      const over = hrs > emp.maxWeeklyHrs;
      const cells = plan.map((v, dIdx) => {
        const cf = guard.cellFlags[`${emp.id}:${dIdx}`];
        const ring = cf && cf.unavail ? ' ring-2 ring-[var(--danger)]' : (cf && cf.rest ? ' ring-2 ring-[var(--warning)]' : '');
        return `<td class="p-1 border-b border-black/[0.06]"><select data-wrow="${vRow}" data-wcol="${dIdx}" aria-label="${escapeHtml(emp.name)} ${dayLabel(dIdx)}" onkeydown="handleWeeklyCellKey(event,'${escapeHtml(emp.id)}',${dIdx},${vRow})" onchange="updateWeeklyCell('${escapeHtml(emp.id)}',${dIdx},this.value)" class="w-full min-h-[32px] px-2 rounded-lg border text-xs font-bold ${codePill(v)}${ring}">${WEEKLY_CODES.map(c => `<option value="${c}" ${v === c ? 'selected' : ''}>${c}</option>`).join('')}</select></td>`;
      }).join('');
      return `<tr>
        <td class="p-1.5 border-b border-black/[0.06]">
          <div class="flex items-center gap-1.5">
            <input type="text" value="${escapeHtml(emp.name)}" onchange="updateEmployee(${idx},'name',this.value)" class="ios-input flex-1 min-w-[100px] font-semibold text-xs" />
            <select aria-label="Role" onchange="updateEmployee(${idx},'role',this.value)" class="ios-input font-bold text-xs w-16">${ROLES.map(r => `<option value="${r}" ${emp.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
          </div>
        </td>
        <td class="p-1 border-b border-black/[0.06] text-center"><input type="number" min="8" max="60" value="${emp.maxWeeklyHrs}" onchange="updateEmployee(${idx},'maxWeeklyHrs',Math.max(8,Math.min(60,Number(this.value)||40)))" class="ios-input w-14 text-center font-bold tabular-nums text-xs" /></td>
        ${cells}
        <td class="p-1.5 border-b border-black/[0.06] text-center tabular-nums text-xs font-bold ${over ? 'text-[var(--danger-text)]' : 'text-[var(--fg)]'}">${hrs}h${over ? ' ⚠' : ''}</td>
        <td class="p-1 border-b border-black/[0.06] text-center no-print"><button type="button" onclick="removeEmployee(${idx})" class="text-xs font-semibold text-[var(--danger-text)] hover:underline">Del</button></td>
      </tr>`;
    }).join('');
    tbl.innerHTML = `
      <thead><tr class="bg-[var(--surface-2)] text-[11px] font-bold text-[var(--muted)] border-b border-black/[0.08]">
        <th class="p-2">Staff</th><th class="p-2 text-center">Max</th>${DAY_LABELS[currentLang].map(d => `<th class="p-2 text-center">${d}</th>`).join('')}<th class="p-2 text-center">Total</th><th class="p-2 text-center no-print">Action</th>
      </tr></thead>
      <tbody>${body}</tbody>
      <tfoot class="bg-[var(--surface-2)] text-xs font-bold">
        <tr class="border-t border-black/[0.08]">
          <td colspan="2" class="p-2 text-right text-[var(--muted)]">Headcount</td>
          ${dayStats.map(ds => `<td class="p-2 text-center tabular-nums ${ds.headcount < state.config.manpowerDaily ? 'text-[var(--danger-text)]' : 'text-[var(--fg)]'}">${ds.headcount}</td>`).join('')}
          <td colspan="2" class="p-2 text-center tabular-nums">${totalScheduled}h</td>
        </tr>
        <tr class="border-t border-black/[0.06] text-[11px]">
          <td colspan="2" class="p-1.5 text-right text-[var(--muted)]">Keyholder (O/C)</td>
          ${dayStats.map(ds => `<td class="p-1.5 text-center ${ds.hasOpenKh && ds.hasCloseKh ? 'text-[var(--success-text)]' : 'text-[var(--danger-text)] bg-[var(--danger-bg)]'}">${ds.hasOpenKh ? '✓' : '✕'}/${ds.hasCloseKh ? '✓' : '✕'}</td>`).join('')}
          <td colspan="2" class="p-1.5 text-center text-[var(--muted)]">ASM / SSV</td>
        </tr>
      </tfoot>
    `;
  }

  // Mobile Daily Card View + My Shift
  const mySel = document.getElementById('mobile-my-staff');
  if (mySel) {
    const curVal = mySel.value || (state.employees[0] && state.employees[0].id) || '';
    mySel.innerHTML = state.employees.map(e => `<option value="${escapeHtml(e.id)}" ${e.id === curVal ? 'selected' : ''}>${escapeHtml(e.name)} (${e.role})</option>`).join('');
  }
  const dayStrip = document.getElementById('mobile-day-strip');
  if (dayStrip) {
    dayStrip.classList.toggle('hidden', mobileWeeklyMode !== 'day');
    dayStrip.innerHTML = DAY_LABELS[currentLang].map((d, i) => `
      <button type="button" onclick="mobileSelectedDay=${i};renderWeekly()" class="px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 ${i === mobileSelectedDay ? 'bg-[var(--accent)] text-white' : 'bg-white text-[var(--fg-2)] border border-black/[0.08]'}">${d} (${dayStats[i].headcount})</button>
    `).join('');
  }
  const mList = document.getElementById('mobile-cards-list');
  if (mList) {
    if (mobileWeeklyMode === 'day') {
      mList.innerHTML = visibleEmps.map(({ e: emp }) => {
        const code = (state.weeklyRoster[emp.id] || [])[mobileSelectedDay] || 'OFF';
        return `<div class="ios-card p-3 flex items-center justify-between gap-2">
          <div><div class="text-sm font-bold text-[var(--fg)]">${escapeHtml(emp.name)}</div><div class="text-xs text-[var(--muted)]">${emp.role} • Max ${emp.maxWeeklyHrs}h</div></div>
          <select aria-label="${escapeHtml(emp.name)}" onchange="updateWeeklyCell('${escapeHtml(emp.id)}',${mobileSelectedDay},this.value)" class="min-h-[40px] px-3 rounded-xl border text-xs font-bold ${codePill(code)}">${WEEKLY_CODES.map(c => `<option value="${c}" ${code === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
        </div>`;
      }).join('');
    } else {
      const empId = (mySel && mySel.value) || (state.employees[0] && state.employees[0].id);
      const plan = state.weeklyRoster[empId] || Array(7).fill('OFF');
      mList.innerHTML = DAY_LABELS[currentLang].map((d, i) => {
        const code = plan[i] || 'OFF';
        return `<div class="ios-card p-3 flex items-center justify-between">
          <span class="text-sm font-bold text-[var(--fg)]">${d}</span>
          <span class="px-3 py-1 rounded-full text-xs font-bold border ${codePill(code)}">${code} (${getShiftHrsByType(code)}h)</span>
        </div>`;
      }).join('');
    }
  }
}

function renderForecast() {
  const totalTarget = state.dailyForecast.reduce((a, d) => a + (d.targetC || 0), 0);
  const totalAdt = state.dailyForecast.reduce((a, d) => a + (d.adt || 0), 0);
  const fas = state.dailyForecast.map(d => calcForecastAccuracy(d.adt, d.actualAdt)).filter(v => v !== null);
  const avgFa = fas.length ? fas.reduce((a, b) => a + b, 0) / fas.length : null;

  const kEl = document.getElementById('forecast-kpi-grid');
  if (kEl) {
    kEl.innerHTML = `
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Weekly Target C.</div><div class="text-xl font-bold tabular-nums mt-0.5">${totalTarget.toFixed(1)}h</div></div>
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Weekly Forecast ADT</div><div class="text-xl font-bold tabular-nums mt-0.5">${totalAdt.toLocaleString()}</div></div>
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">Avg Forecast Accuracy</div><div class="text-xl font-bold tabular-nums mt-0.5 ${avgFa !== null && avgFa >= 90 ? 'text-[var(--success-text)]' : 'text-[var(--warning-text)]'}">${avgFa === null ? '—' : avgFa.toFixed(1) + '%'}</div></div>
      <div class="ios-card px-3.5 py-2.5"><div class="text-[11px] font-semibold text-[var(--muted)]">NC% Budget</div><div class="text-xl font-bold tabular-nums mt-0.5">${state.config.ncBudgetPct.toFixed(1)}%</div></div>
    `;
  }

  const tbl = document.getElementById('forecast-table');
  if (tbl) {
    tbl.innerHTML = `
      <thead><tr class="bg-[var(--surface-2)] text-[11px] font-bold text-[var(--muted)] border-b border-black/[0.08]">
        <th class="p-2">Day</th><th class="p-2">Forecast ADT</th><th class="p-2">Actual ADT</th><th class="p-2">IPTs</th><th class="p-2">IPLH Target</th><th class="p-2">Target C.</th><th class="p-2">FA%</th>
      </tr></thead>
      <tbody>${state.dailyForecast.map((d, i) => {
        const fa = calcForecastAccuracy(d.adt, d.actualAdt);
        return `<tr class="border-b border-black/[0.06]">
          <td class="p-2 font-bold text-xs">${dayLabel(i)}</td>
          <td class="p-1.5"><input type="number" min="0" value="${d.adt}" onchange="updateForecastCell(${i},'adt',this.value)" class="ios-input w-20 text-center tabular-nums font-semibold" /></td>
          <td class="p-1.5"><input type="number" min="0" placeholder="—" value="${d.actualAdt ?? ''}" onchange="updateForecastCell(${i},'actualAdt',this.value)" class="ios-input w-20 text-center tabular-nums" /></td>
          <td class="p-1.5"><input type="number" min="0.1" step="0.05" value="${d.ipts}" onchange="updateForecastCell(${i},'ipts',this.value)" class="ios-input w-20 text-center tabular-nums" /></td>
          <td class="p-1.5"><input type="number" min="0.1" step="0.1" value="${d.iplh}" onchange="updateForecastCell(${i},'iplh',this.value)" class="ios-input w-20 text-center tabular-nums" /></td>
          <td class="p-2 font-bold text-xs tabular-nums text-[var(--accent-text)]">${d.targetC.toFixed(1)}h</td>
          <td class="p-2 text-xs font-bold tabular-nums ${fa === null ? 'text-[var(--muted)]' : (fa >= 90 ? 'text-[var(--success-text)]' : 'text-[var(--warning-text)]')}">${fa === null ? '—' : fa.toFixed(1) + '%'}</td>
        </tr>`;
      }).join('')}</tbody>
    `;
  }
}

function sortDashboardTable(key) {
  if (dashSortKey === key) dashSortAsc = !dashSortAsc;
  else { dashSortKey = key; dashSortAsc = false; }
  renderDashboard();
}

function renderDashboard() {
  const scEl = document.getElementById('kpi-scorecard-grid');
  const tblEl = document.getElementById('dash-staff-table');
  if (!scEl || !tblEl) return;

  // 5-KPI Store Health Scorecard
  const { list } = evaluateFiveKpis();
  const pillStyle = (st) => st === 'green' ? 'bg-[var(--success-bg)] text-[var(--success-text)]' : (st === 'red' ? 'bg-[var(--danger-bg)] text-[var(--danger-text)]' : 'bg-[var(--warning-bg)] text-[var(--warning-text)]');
  scEl.innerHTML = list.map(k => `
    <div class="rounded-2xl bg-[var(--surface-2)] border border-black/[0.06] p-3 space-y-1">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-[var(--fg)]">${k.id}</span>
        <span class="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${pillStyle(k.status)}">${k.status}</span>
      </div>
      <div class="text-xl font-bold tabular-nums text-[var(--fg)]">${k.val}</div>
      <div class="text-[11px] font-semibold text-[var(--muted)]">Target: ${k.target}</div>
      <div class="text-[11px] text-[var(--fg-2)] leading-snug pt-0.5">${escapeHtml(k.tip)}</div>
    </div>
  `).join('');

  // Filtered Weekly Analytics
  const period = (document.getElementById('dash-filter-days') || {}).value || 'all';
  const shiftF = (document.getElementById('dash-filter-shift') || {}).value || 'all';
  const roleF = (document.getElementById('dash-filter-role') || {}).value || 'all';
  const dayIdx = period === 'weekday' ? [0, 1, 2, 3, 4] : (period === 'weekend' ? [5, 6] : [0, 1, 2, 3, 4, 5, 6]);
  const emps = state.employees.filter(e => roleF === 'all' || e.role === roleF);
  const dailyByType = { OPEN: dayIdx.map(() => 0), MID: dayIdx.map(() => 0), CLOSE: dayIdx.map(() => 0), PART: dayIdx.map(() => 0) };

  const rows = emps.map(emp => {
    const plan = state.weeklyRoster[emp.id] || [];
    const counts = { OPEN: 0, MID: 0, CLOSE: 0, PART: 0 };
    let hrs = 0;
    dayIdx.forEach((d, pos) => {
      const code = plan[d] || 'OFF';
      if (code === 'OFF' || (shiftF !== 'all' && code !== shiftF)) return;
      const h = getShiftHrsByType(code);
      if (counts[code] !== undefined) counts[code]++;
      if (dailyByType[code]) dailyByType[code][pos] += h;
      hrs += h;
    });
    const maxHrs = Math.round(emp.maxWeeklyHrs * (dayIdx.length / 7));
    const utilPct = maxHrs > 0 ? Math.round((hrs / maxHrs) * 100) : 0;
    const status = utilPct > 100 ? 'Over' : (utilPct < 60 && shiftF === 'all' ? 'Under' : 'OK');
    return { name: emp.name, role: emp.role, counts, scheduledHrs: hrs, maxHrs, utilPct, status };
  });

  const sorted = [...rows].sort((a, b) => {
    const va = a[dashSortKey], vb = b[dashSortKey];
    if (typeof va === 'string') return dashSortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    return dashSortAsc ? va - vb : vb - va;
  });

  tblEl.innerHTML = `<table class="w-full text-xs border-collapse">
    <thead><tr class="bg-[var(--surface-2)] text-[var(--muted)] font-bold border-b border-black/[0.08]">
      <th class="p-2 cursor-pointer" onclick="sortDashboardTable('name')">Staff</th>
      <th class="p-2">Role</th>
      <th class="p-2">Shifts</th>
      <th class="p-2 cursor-pointer" onclick="sortDashboardTable('scheduledHrs')">Hours</th>
      <th class="p-2 cursor-pointer" onclick="sortDashboardTable('utilPct')">Util%</th>
      <th class="p-2">Status</th>
    </tr></thead>
    <tbody>${sorted.map(r => `
      <tr class="border-b border-black/[0.06]">
        <td class="p-2 font-bold text-[var(--fg)]">${escapeHtml(r.name)}</td>
        <td class="p-2 font-semibold text-[var(--muted)]">${r.role}</td>
        <td class="p-2">${['OPEN', 'MID', 'CLOSE', 'PART'].filter(k => r.counts[k] > 0).map(k => `<span class="inline-block px-1.5 py-0.5 rounded bg-[var(--surface-2)] font-bold mr-1">${k}:${r.counts[k]}</span>`).join('') || '—'}</td>
        <td class="p-2 font-bold tabular-nums">${r.scheduledHrs}h / ${r.maxHrs}h</td>
        <td class="p-2 font-bold tabular-nums">${r.utilPct}%</td>
        <td class="p-2"><span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${r.status === 'Over' ? 'bg-[var(--danger-bg)] text-[var(--danger-text)]' : (r.status === 'Under' ? 'bg-[var(--warning-bg)] text-[var(--warning-text)]' : 'bg-[var(--success-bg)] text-[var(--success-text)]')}">${r.status}</span></td>
      </tr>
    `).join('')}</tbody>
  </table>`;

  // Render Chart.js 4.4.1 graphs
  if (typeof Chart === 'function') {
    const labels = dayIdx.map(d => dayLabel(d));
    const targetSeries = dayIdx.map(d => (state.dailyForecast[d] && state.dailyForecast[d].targetC) || 0);
    const drawChart = (id, cfg) => {
      const ctx = document.getElementById(id);
      if (!ctx || typeof ctx.getContext !== 'function') return;
      if (chartInstances[id]) chartInstances[id].destroy();
      chartInstances[id] = new Chart(ctx, cfg);
    };
    drawChart('chart-daily-hours', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'OPEN', data: dailyByType.OPEN, backgroundColor: cssVar('--teal'), borderRadius: 4, stack: 's' },
          { label: 'MID', data: dailyByType.MID, backgroundColor: cssVar('--amber'), borderRadius: 4, stack: 's' },
          { label: 'CLOSE', data: dailyByType.CLOSE, backgroundColor: cssVar('--indigo'), borderRadius: 4, stack: 's' },
          { label: 'PART', data: dailyByType.PART, backgroundColor: cssVar('--accent'), borderRadius: 4, stack: 's' },
          { label: 'Target C.', data: targetSeries, type: 'line', borderColor: cssVar('--fg'), borderWidth: 2, tension: 0.3, pointRadius: 3 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } }, scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } } }
    });
    const mixTotals = ['OPEN', 'MID', 'CLOSE', 'PART'].map(k => dailyByType[k].reduce((a, b) => a + b, 0));
    drawChart('chart-shift-mix', {
      type: 'doughnut',
      data: { labels: ['OPEN', 'MID', 'CLOSE', 'PART'], datasets: [{ data: mixTotals, backgroundColor: [cssVar('--teal'), cssVar('--amber'), cssVar('--indigo'), cssVar('--accent')], borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '64%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } } }
    });
    drawChart('chart-staff-util', {
      type: 'bar',
      data: {
        labels: rows.map(r => r.name),
        datasets: [{ label: 'Utilization %', data: rows.map(r => r.utilPct), backgroundColor: rows.map(r => r.utilPct > 100 ? cssVar('--danger') : cssVar('--accent')), borderRadius: 6 }]
      },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, max: 130 } } }
    });
  }
}

// ============================================================================
// NAVIGATION, LANGUAGE, MODALS, FOCUS TRAP & TOAST
// ============================================================================
function switchTab(tab) {
  currentTab = tab;
  const tabs = ['daily', 'weekly', 'forecast', 'dashboard', 'settings'];
  tabs.forEach(t => {
    const view = document.getElementById(`view-${t}`);
    const nav = document.getElementById(`nav-${t}`);
    const bnav = document.getElementById(`bnav-${t}`);
    if (view) view.classList.toggle('hidden', t !== tab);
    if (nav) { nav.classList.toggle('active', t === tab); nav.setAttribute('aria-selected', String(t === tab)); }
    if (bnav) { bnav.classList.toggle('active', t === tab); bnav.setAttribute('aria-selected', String(t === tab)); }
  });
  const titleMap = { daily: I18N[currentLang].navDaily, weekly: I18N[currentLang].navWeekly, forecast: I18N[currentLang].navForecast, dashboard: I18N[currentLang].navDashboard, settings: I18N[currentLang].navSettings };
  const mt = document.getElementById('mobile-page-title');
  if (mt) mt.textContent = titleMap[tab] || 'LST';
  if (tab === 'dashboard') renderDashboard();
}

function setLang(lang) {
  currentLang = lang === 'th' ? 'th' : 'en';
  document.documentElement.lang = currentLang;
  const enB = document.getElementById('lang-en-btn'), thB = document.getElementById('lang-th-btn'), mB = document.getElementById('mobile-lang-btn');
  if (enB) enB.classList.toggle('active', currentLang === 'en');
  if (thB) thB.classList.toggle('active', currentLang === 'th');
  if (mB) mB.textContent = currentLang.toUpperCase();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
  });
  renderAll();
}

function getActiveModal() {
  for (const id of ['confirm-modal', 'sync-modal', 'optimize-modal']) {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) return el;
  }
  return null;
}
function setBackgroundInert(locked) {
  const shell = document.getElementById('app-shell');
  if (!shell) return;
  shell.inert = !!locked;
  if (locked && typeof shell.setAttribute === 'function') shell.setAttribute('aria-hidden', 'true');
  else if (!locked && typeof shell.removeAttribute === 'function') shell.removeAttribute('aria-hidden');
}

function trapFocusInModal(modalEl) {
  setBackgroundInert(true);
  if (document.activeElement && document.activeElement !== document.body) lastFocusedBeforeModal = document.activeElement;
  if (modalEl && typeof modalEl.querySelector === 'function') {
    const f = modalEl.querySelector('button:not([disabled]), input:not([disabled]), select:not([disabled])');
    if (f && typeof f.focus === 'function') f.focus();
  }
}
function releaseModalFocus() {
  setBackgroundInert(false);
  const prev = lastFocusedBeforeModal; lastFocusedBeforeModal = null;
  if (prev && typeof prev.focus === 'function') prev.focus();
}

function openConfirmModal(title, msg, onOk) {
  pendingConfirmAction = onOk;
  const m = document.getElementById('confirm-modal');
  document.getElementById('confirm-modal-title').textContent = title;
  document.getElementById('confirm-modal-msg').textContent = msg;
  if (m) { m.classList.remove('hidden'); trapFocusInModal(m); }
}
function closeConfirmModal() {
  pendingConfirmAction = null;
  const m = document.getElementById('confirm-modal');
  if (m) m.classList.add('hidden');
  releaseModalFocus();
}
function executeConfirmModal() { const fn = pendingConfirmAction; closeConfirmModal(); if (typeof fn === 'function') fn(); }

function showToast(msg, actionLabel, actionFn) {
  const el = document.getElementById('toast'), m = document.getElementById('toast-msg'), act = document.getElementById('toast-action');
  if (!el || !m) return;
  m.textContent = msg;
  pendingToastAction = actionFn || null;
  if (act) { act.textContent = actionLabel || 'Undo'; act.classList.toggle('hidden', !actionFn); }
  el.classList.remove('opacity-0', 'translate-y-[-12px]', 'pointer-events-none');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('opacity-0', 'translate-y-[-12px]', 'pointer-events-none'), 3000);
}
function executeToastAction() { if (typeof pendingToastAction === 'function') pendingToastAction(); pendingToastAction = null; }

// ============================================================================
// CLOUD SYNC & SMART OPTIMIZER
// ============================================================================
function updateCloudPill() {
  const lbl = document.getElementById('cloud-sync-label');
  const d1 = document.getElementById('cloud-sync-dot'), d2 = document.getElementById('mobile-sync-dot');
  const map = {
    local: ['Local Only', 'bg-[var(--muted)]'],
    synced: ['Synced', 'bg-[var(--success)]'],
    syncing: ['Syncing…', 'bg-[var(--accent)]'],
    offline: ['Offline', 'bg-[var(--warning)]'],
    conflict: ['Conflict', 'bg-[var(--danger)]']
  };
  const [text, clr] = map[cloudStatus] || map.local;
  if (lbl) lbl.textContent = text;
  if (d1) d1.className = `w-2 h-2 rounded-full ${clr}`;
  if (d2) d2.className = `w-2 h-2 rounded-full ${clr}`;
}

function openSyncModal() {
  const m = document.getElementById('sync-modal'); if (!m) return;
  document.getElementById('sync-store-id').value = cloudCfg.storeId || 'little-walk';
  document.getElementById('sync-key-input').value = cloudCfg.syncKey || '';
  document.getElementById('sync-auto-toggle').checked = Boolean(cloudCfg.autoSync);
  m.classList.remove('hidden');
  trapFocusInModal(m);
}
function closeSyncModal() {
  const sid = document.getElementById('sync-store-id'), sky = document.getElementById('sync-key-input'), aut = document.getElementById('sync-auto-toggle');
  if (sid) cloudCfg.storeId = (sid.value || 'little-walk').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'little-walk';
  if (sky) cloudCfg.syncKey = sky.value || '';
  if (aut) cloudCfg.autoSync = Boolean(aut.checked);
  try { localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cloudCfg)); } catch (_e) {}
  const m = document.getElementById('sync-modal'); if (m) m.classList.add('hidden');
  releaseModalFocus(); updateCloudPill();
}

async function pushToCloud(silent = false, force = false) {
  cloudStatus = 'syncing'; updateCloudPill();
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (cloudCfg.syncKey) headers['x-sync-key'] = cloudCfg.syncKey;
    const r = await fetch('/api/state', {
      method: 'PUT', headers,
      body: JSON.stringify({ storeId: cloudCfg.storeId, expectedVersion: force ? undefined : cloudCfg.version, state })
    });
    const d = await r.json();
    if (r.status === 409) {
      cloudStatus = 'conflict'; updateCloudPill();
      const box = document.getElementById('sync-conflict-box'), msg = document.getElementById('sync-conflict-msg');
      if (box) box.classList.remove('hidden');
      if (msg) msg.textContent = `Server has v${d.version} while local is v${cloudCfg.version}.`;
      return;
    }
    if (!r.ok) throw new Error(d.error || 'Sync failed');
    cloudCfg.version = d.version || cloudCfg.version + 1;
    try { localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cloudCfg)); } catch (_e) {}
    cloudStatus = 'synced'; updateCloudPill();
    const box = document.getElementById('sync-conflict-box'); if (box) box.classList.add('hidden');
    if (!silent) showToast(`Synced v${cloudCfg.version}`);
  } catch (err) {
    cloudStatus = 'offline'; updateCloudPill();
    const st = document.getElementById('sync-modal-status'); if (st) st.textContent = `Offline / API unavailable: ${err.message}`;
  }
}

async function pullFromCloud() {
  cloudStatus = 'syncing'; updateCloudPill();
  try {
    const headers = {};
    if (cloudCfg.syncKey) headers['x-sync-key'] = cloudCfg.syncKey;
    const r = await fetch(`/api/state?storeId=${encodeURIComponent(cloudCfg.storeId)}`, { headers });
    const d = await r.json();
    if (!r.ok || !d.state) throw new Error(d.error || 'No cloud state');
    state = normalizeState(d.state);
    cloudCfg.version = d.version || 0;
    saveState(true); syncInputs(); renderAll();
    cloudStatus = 'synced'; updateCloudPill();
    const box = document.getElementById('sync-conflict-box'); if (box) box.classList.add('hidden');
    showToast(`Pulled v${cloudCfg.version}`);
  } catch (err) {
    cloudStatus = 'offline'; updateCloudPill();
    const st = document.getElementById('sync-modal-status'); if (st) st.textContent = `Pull failed: ${err.message}`;
  }
}

function resolveConflict(action) {
  if (action === 'pull') pullFromCloud();
  else pushToCloud(false, true);
}

async function openOptimizeModal() {
  const m = document.getElementById('optimize-modal');
  const listEl = document.getElementById('optimize-options-list');
  const engEl = document.getElementById('optimize-engine-label');
  const baEl = document.getElementById('optimize-before-after');
  const before = evaluateSchedule();
  const lockedCount = state.shifts.filter(s => s.locked).length;

  if (baEl) {
    baEl.innerHTML = `<div class="rounded-xl bg-[var(--surface-2)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
      <div><strong>Current Plan:</strong> Floor <strong class="tabular-nums">${before.floorHrs.toFixed(1)}h</strong> • VTI <strong class="tabular-nums">${before.vtiPct > 0 ? '+' : ''}${before.vtiPct.toFixed(1)}%</strong> • NC <strong class="tabular-nums">${before.ncHrs.toFixed(1)}h</strong></div>
      <span class="px-2 py-0.5 rounded-full bg-white font-bold text-[var(--accent-text)]">Locked: ${lockedCount}/${state.shifts.length}</span>
    </div>`;
  }
  if (!m || !listEl || !engEl) return autoBalanceVTI();
  m.classList.remove('hidden');
  trapFocusInModal(m);
  engEl.textContent = 'Calculating 3 schedule options…';
  listEl.innerHTML = '<div class="p-4 text-center text-xs text-[var(--muted)]">Running optimizer…</div>';

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (cloudCfg.syncKey) headers['x-sync-key'] = cloudCfg.syncKey;
    const r = await fetch('/api/optimize', {
      method: 'POST', headers,
      body: JSON.stringify({ config: state.config, wfm: state.wfm, shifts: state.shifts })
    });
    if (!r.ok) throw new Error('Optimizer API unavailable');
    const data = await r.json();
    latestOptimizeOptions = data.options || [];
    engEl.textContent = data.engine === 'ortools-cp-sat' ? 'Engine: Google OR-Tools CP-SAT' : 'Engine: Smart Heuristic Fallback';
    listEl.innerHTML = latestOptimizeOptions.map((o, i) => {
      const mt = o.metrics || {};
      const vti = Number(mt.vtiPct || 0);
      const badge = Math.abs(vti) <= state.config.vtiTolerance ? 'bg-[var(--success-bg)] text-[var(--success-text)]' : 'bg-[var(--warning-bg)] text-[var(--warning-text)]';
      return `<div class="rounded-2xl border border-black/[0.08] bg-[var(--surface-2)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-bold text-[var(--fg)]">${escapeHtml(o.label)}</span>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${badge}">After VTI ${vti > 0 ? '+' : ''}${vti.toFixed(1)}%</span>
          </div>
          <div class="text-[11px] text-[var(--muted)]">Floor ${Number(mt.floorHrs || 0).toFixed(1)}h • NC ${Number(mt.ncHrs || 0).toFixed(1)}h • Peak collisions: ${mt.peakViolations || 0}</div>
        </div>
        <button type="button" onclick="applyOptimizeOption(${i})" class="ios-btn ios-btn-primary text-xs">Apply</button>
      </div>`;
    }).join('');
  } catch (_e) {
    engEl.textContent = 'Offline preview — use Local Auto-Balance below';
    listEl.innerHTML = '<div class="p-3 rounded-xl bg-[var(--surface-2)] text-xs text-[var(--muted)]">Live /api/optimize is available when deployed on Vercel. Click <strong>Local Auto-Balance</strong> to optimize directly in-browser.</div>';
  }
}

function closeOptimizeModal() {
  const m = document.getElementById('optimize-modal');
  if (m) m.classList.add('hidden');
  releaseModalFocus();
}

function applyOptimizeOption(idx) {
  const opt = latestOptimizeOptions[idx]; if (!opt || !Array.isArray(opt.shifts)) return;
  pushUndoSnapshot();
  state.shifts = opt.shifts.map(s => ({ ...s, aiAssigned: !s.locked }));
  saveState(); closeOptimizeModal(); renderAll();
  showToast(`Applied "${opt.label}"`, 'Undo', undo);
}

// ============================================================================
// EXPORT / BACKUP / RESET & GLOBAL KEYBOARD
// ============================================================================
function exportFullCSV() {
  const rows = [['Section', 'Name/Role', 'Type/Day', 'Start/Detail', 'End/Hours']];
  getOrderedShifts().forEach(({ s }) => rows.push(['Daily', s.role, s.type, toHHMM(s.start), toHHMM(s.end)]));
  state.employees.forEach(e => rows.push(['Weekly', `${e.name} (${e.role})`, `Max ${e.maxWeeklyHrs}h`, (state.weeklyRoster[e.id] || []).join(' | '), '']));
  const csv = '\uFEFF' + rows.map(r => r.map(csvCell).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = 'lst_labor_schedule_v3.csv';
  a.click();
  showToast('Exported CSV');
}

function exportBackupJSON() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
  a.download = 'lst_backup_v3.json';
  a.click();
  showToast('Exported JSON backup');
}

function importBackupJSON(e) {
  const file = e.target && e.target.files && e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      pushUndoSnapshot();
      state = normalizeState(JSON.parse(reader.result));
      saveState(); syncInputs(); renderAll();
      showToast('Backup restored');
    } catch (_err) { showToast('Invalid JSON file'); }
  };
  reader.readAsText(file);
}

function requestResetDefaults() {
  openConfirmModal('Reset to Defaults?', 'This will replace all shifts, roster, and forecast values with defaults.', () => {
    pushUndoSnapshot();
    state = normalizeState(DEFAULT_STATE);
    saveState(); syncInputs(); renderAll();
    showToast('Reset to defaults', 'Undo', undo);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    const activeModal = getActiveModal();
    if (activeModal && typeof activeModal.querySelectorAll === 'function') {
      const f = Array.from(activeModal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled])'));
      if (f.length) {
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); return; }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); return; }
      }
    }
  }
  if (e.key === 'Escape') {
    if (!document.getElementById('confirm-modal').classList.contains('hidden')) closeConfirmModal();
    if (!document.getElementById('sync-modal').classList.contains('hidden')) closeSyncModal();
    if (!document.getElementById('optimize-modal').classList.contains('hidden')) closeOptimizeModal();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement && document.activeElement.tagName) || '')) {
    e.preventDefault();
    if (e.shiftKey) redo(); else undo();
  }
});

// Boot
syncInputs();
renderAll();
updateUndoButtons();
if (typeof navigator !== 'undefined' && navigator.serviceWorker && typeof window !== 'undefined' && window.location && window.location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}


// ==================== SEMANTIC THEME & OFFLINE MONITOR (v3.2.0) ====================
function cssVar(name) {
  if (typeof document === 'undefined' || !document.documentElement) return '';
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function applyTheme(theme) {
  if (typeof document === 'undefined') return;
  const t = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem('lst_theme', t); } catch (_) {}
  const sunSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const moonSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  ['theme-toggle-btn', 'mobile-theme-btn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = t === 'dark' ? sunSvg : moonSvg;
      el.setAttribute('aria-pressed', String(t === 'dark'));
    }
  });
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
  if (typeof renderDashboard === 'function' && currentTab === 'dashboard') renderDashboard();
}

function updateOfflineUI(userRetry) {
  if (typeof navigator === 'undefined' || typeof document === 'undefined') return;
  const offline = navigator.onLine === false;
  const banner = document.getElementById('offline-banner');
  if (banner) banner.classList.toggle('hidden', !offline);
  if (userRetry && !offline && typeof showToast === 'function') {
    showToast('Back online', 'success');
  }
}

function initThemeAndOffline() {
  let saved = 'light';
  try {
    const s = localStorage.getItem('lst_theme');
    if (s === 'dark' || s === 'light') saved = s;
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) saved = 'dark';
  } catch (_) {}
  applyTheme(saved);
  updateOfflineUI(false);
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => updateOfflineUI(true));
    window.addEventListener('offline', () => updateOfflineUI(false));
  }
}
