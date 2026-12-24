const assert = require('assert');
const health = require('../api/health');
const stateHandler = require('../api/state');
const optimizeHandler = require('../api/optimize');

function makeRes() {
  return {
    statusCode: 200, headers: {}, body: null,
    setHeader(k, v) { this.headers[k] = v; },
    status(c) { this.statusCode = c; return this; },
    json(obj) { this.body = obj; return this; }
  };
}

(async () => {
  // 1. Health unconfigured
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.SYNC_SECRET;
  const rh = makeRes();
  health({ method: 'GET' }, rh);
  assert.strictEqual(rh.statusCode, 200);
  assert.strictEqual(rh.body.mode, 'unconfigured');

  // 2. State returns 503 when unconfigured
  const r503 = makeRes();
  await stateHandler({ method: 'GET', query: { storeId: 'default' }, headers: {} }, r503);
  assert.strictEqual(r503.statusCode, 503);

  // 3. Configure mock Upstash Redis
  process.env.UPSTASH_REDIS_REST_URL = 'https://mock.upstash.io';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'mock-token';
  process.env.SYNC_SECRET = 'top-secret';
  const kv = new Map();
  global.fetch = async (_url, opts) => {
    const cmd = JSON.parse(opts.body);
    if (cmd[0] === 'GET') return { ok: true, json: async () => ({ result: kv.get(cmd[1]) || null }) };
    if (cmd[0] === 'SET') { kv.set(cmd[1], cmd[2]); return { ok: true, json: async () => ({ result: 'OK' }) }; }
    return { ok: false, status: 400 };
  };

  // 4. Reject missing/wrong sync key
  const r401 = makeRes();
  await stateHandler({ method: 'GET', query: { storeId: 'default' }, headers: { 'x-sync-key': 'wrong' } }, r401);
  assert.strictEqual(r401.statusCode, 401);

  // 5. Reject bad storeId
  const r400 = makeRes();
  await stateHandler({ method: 'GET', query: { storeId: 'BAD ID!!' }, headers: { 'x-sync-key': 'top-secret' } }, r400);
  assert.strictEqual(r400.statusCode, 400);

  // 6. PUT v1
  const rPut = makeRes();
  await stateHandler({
    method: 'PUT',
    headers: { 'x-sync-key': 'top-secret' },
    body: { storeId: 'little-walk', expectedVersion: 0, state: { wfm: { adt: 415 } } }
  }, rPut);
  assert.strictEqual(rPut.statusCode, 200);
  assert.strictEqual(rPut.body.version, 1);

  // 7. GET v1
  const rGet = makeRes();
  await stateHandler({ method: 'GET', query: { storeId: 'little-walk' }, headers: { 'x-sync-key': 'top-secret' } }, rGet);
  assert.strictEqual(rGet.statusCode, 200);
  assert.strictEqual(rGet.body.state.wfm.adt, 415);
  assert.strictEqual(rGet.body.version, 1);

  // 8. Stale PUT triggers 409 Conflict
  const r409 = makeRes();
  await stateHandler({
    method: 'PUT',
    headers: { 'x-sync-key': 'top-secret' },
    body: { storeId: 'little-walk', expectedVersion: 0, state: { wfm: { adt: 100 } } }
  }, r409);
  assert.strictEqual(r409.statusCode, 409);


  // 8b. POST /api/optimize rejects wrong x-sync-key when SYNC_SECRET is set
  const rOpt401 = makeRes();
  await optimizeHandler({ method: 'POST', headers: { 'x-sync-key': 'bad' }, body: { config: {}, wfm: {}, shifts: [{}] } }, rOpt401);
  assert.strictEqual(rOpt401.statusCode, 401);

  // 9. POST /api/optimize fallback returns 3 ranked options (authenticated)
  delete process.env.OPTIMIZER_URL;
  const rOpt = makeRes();
  await optimizeHandler({
    method: 'POST',
    headers: { 'x-sync-key': 'top-secret' },
    body: {
      config: { workStart: 360, workEnd: 1080, opStart: 390, opEnd: 1050, peakStart: 510, peakEnd: 570, minFloorCount: 2 },
      wfm: { targetC: 28 },
      shifts: [
        { type: 'OPEN', role: 'ASM', start: 360, end: 870, breakStart: 600, ncBlocks: [] },
        { type: 'OPEN', role: 'HL', start: 360, end: 870, breakStart: 630, ncBlocks: [] },
        { type: 'CLOSE', role: 'SSV', start: 540, end: 1080, breakStart: 750, ncBlocks: [] },
        { type: 'CLOSE', role: 'FT', start: 540, end: 1080, breakStart: 780, ncBlocks: [] }
      ]
    }
  }, rOpt);
  assert.strictEqual(rOpt.statusCode, 200);
  assert.strictEqual(rOpt.body.engine, 'heuristic-fallback');
  assert.strictEqual(rOpt.body.options.length, 3);
  // 10. POST /api/optimize preserves locked: true shifts and adjusts unlocked MID shifts
  const rOptLock = makeRes();
  await optimizeHandler({
    method: 'POST',
    headers: { 'x-sync-key': 'top-secret' },
    body: {
      config: { workStart: 360, workEnd: 1080, opStart: 390, opEnd: 1050, peakStart: 510, peakEnd: 570, minFloorCount: 1 },
      wfm: { targetC: 14 },
      shifts: [
        { type: 'OPEN', role: 'ASM', start: 360, end: 900, breakStart: 510, ncBlocks: [], locked: true },
        { type: 'MID', role: 'HL', start: 480, end: 1020, breakStart: 660, ncBlocks: [], locked: false }
      ]
    }
  }, rOptLock);
  assert.strictEqual(rOptLock.statusCode, 200);
  const balOpt = rOptLock.body.options.find(o => o.mode === 'balanced');
  assert.strictEqual(balOpt.shifts[0].start, 360, 'Locked shift start must not change');
  assert.strictEqual(balOpt.shifts[0].end, 900, 'Locked shift end must not change');
  assert.strictEqual(balOpt.shifts[0].breakStart, 510, 'Locked shift breakStart must not be mutated');
  assert.ok(balOpt.shifts[1].end < 1020, 'Unlocked MID shift should be trimmed toward targetC');

  console.log('PASS: tests/api.test.js (/api/optimize heuristic-fallback + locked/MID preservation)');
  console.log('PASS: tests/api.test.js (health, 503, 401, 400, PUT/GET, 409 conflict, optimize, lock)');
})().catch((e) => { console.error(e); process.exit(1); });
