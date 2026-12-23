const crypto = require('crypto');

const STORE_ID_RE = /^[a-z0-9_-]{1,40}$/;
const MAX_BODY_BYTES = 512 * 1024;

function getRedisConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/$/, '');
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  if (!url || !token) return null;
  return { url, token };
}

function safeEqual(a, b) {
  const ba = Buffer.from(String(a || ''), 'utf8');
  const bb = Buffer.from(String(b || ''), 'utf8');
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function isAuthorized(req) {
  const secret = process.env.SYNC_SECRET || '';
  if (!secret) return true;
  const supplied = req.headers['x-sync-key'] || '';
  return safeEqual(supplied, secret);
}

async function redisCmd(cfg, cmdArray) {
  const resp = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cmdArray)
  });
  if (!resp.ok) {
    throw new Error(`Redis REST error: ${resp.status}`);
  }
  const data = await resp.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      const err = new Error('Payload too large');
      err.status = 413;
      throw err;
    }
    return JSON.parse(req.body);
  }
  return null;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET' && req.method !== 'PUT') {
    res.setHeader('Allow', 'GET, PUT');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const cfg = getRedisConfig();
  if (!cfg) {
    return res.status(503).json({
      ok: false,
      error: 'Cloud database not configured (set UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN)'
    });
  }

  if (!isAuthorized(req)) {
    return res.status(401).json({ ok: false, error: 'Invalid or missing x-sync-key' });
  }

  try {
    if (req.method === 'GET') {
      const storeId = String((req.query && req.query.storeId) || 'default').trim().toLowerCase();
      if (!STORE_ID_RE.test(storeId)) {
        return res.status(400).json({ ok: false, error: 'Invalid storeId (use a-z, 0-9, _ or -, max 40 chars)' });
      }
      const raw = await redisCmd(cfg, ['GET', `lst:state:${storeId}`]);
      if (!raw) {
        return res.status(200).json({ ok: true, storeId, state: null, version: 0, updatedAt: null });
      }
      const rec = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return res.status(200).json({
        ok: true,
        storeId,
        state: rec.state || null,
        version: Number(rec.version) || 0,
        updatedAt: rec.updatedAt || null
      });
    }

    // PUT
    let body;
    try {
      body = parseBody(req);
    } catch (e) {
      return res.status(e.status || 400).json({ ok: false, error: e.message || 'Invalid JSON body' });
    }

    if (!body || !body.state || typeof body.state !== 'object') {
      return res.status(400).json({ ok: false, error: 'Missing state object' });
    }
    const storeId = String(body.storeId || 'default').trim().toLowerCase();
    if (!STORE_ID_RE.test(storeId)) {
      return res.status(400).json({ ok: false, error: 'Invalid storeId' });
    }
    const serializedState = JSON.stringify(body.state);
    if (Buffer.byteLength(serializedState, 'utf8') > MAX_BODY_BYTES) {
      return res.status(413).json({ ok: false, error: 'State exceeds 512 KB limit' });
    }

    const key = `lst:state:${storeId}`;
    const existingRaw = await redisCmd(cfg, ['GET', key]);
    const existing = existingRaw ? (typeof existingRaw === 'string' ? JSON.parse(existingRaw) : existingRaw) : null;
    const currentVersion = existing ? (Number(existing.version) || 0) : 0;
    const expectedVersion = body.expectedVersion !== undefined ? Number(body.expectedVersion) : null;

    if (!body.force && expectedVersion !== null && expectedVersion !== currentVersion) {
      return res.status(409).json({
        ok: false,
        error: 'Version conflict',
        storeId,
        version: currentVersion,
        updatedAt: existing ? existing.updatedAt : null,
        state: existing ? existing.state : null
      });
    }

    const nextRecord = {
      state: body.state,
      version: currentVersion + 1,
      updatedAt: new Date().toISOString()
    };
    await redisCmd(cfg, ['SET', key, JSON.stringify(nextRecord)]);
    return res.status(200).json({
      ok: true,
      storeId,
      version: nextRecord.version,
      updatedAt: nextRecord.updatedAt
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
};
