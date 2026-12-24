const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const code = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', 'app.js'), 'utf8');
const els = {};
function makeEl(id) {
  if (!els[id]) {
    els[id] = {
      id, value: '', textContent: '', innerHTML: '', className: '', checked: false,
      disabled: false, style: {},
      classList: {
        _s: new Set(),
        add(...x) { x.forEach(i => this._s.add(i)); },
        remove(...x) { x.forEach(i => this._s.delete(i)); },
        toggle(x, f) { if (f === undefined) f = !this._s.has(x); f ? this._s.add(x) : this._s.delete(x); },
        contains(x) { return this._s.has(x); }
      },
      setAttribute() {}, getAttribute() { return ''; }, addEventListener() {}, focus() {},
      querySelector: () => null, querySelectorAll: () => []
    };
  }
  return els[id];
}

const ctx = {
  console, Math, Number, String, Boolean, Array, Object, JSON, Date, Set, RegExp, parseFloat, parseInt, isNaN, isFinite,
  setTimeout: () => 1, clearTimeout: () => {},
  document: {
    documentElement: { lang: 'en' },
    getElementById: makeEl,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {},
    createElement: () => makeEl('_t' + Math.random()),
    body: makeEl('body'),
    activeElement: null
  },
  window: { addEventListener: () => {}, location: { protocol: 'https:' } },
  localStorage: { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } },
  navigator: {},
  Blob: class {}, URL: { createObjectURL: () => '', revokeObjectURL: () => {} }
};

vm.createContext(ctx);
vm.runInContext(code, ctx);

// 1. Core WFM calculations
const r = ctx.evaluateSchedule();
assert.ok(r.floorHrs > 0, 'Default floor hours should be positive');
assert.strictEqual(ctx.calcForecastAccuracy(360, 400), 90, 'FA% should be 90');

// 2. Navigation sync (Sidebar + Mobile TabBar)
ctx.switchTab('weekly');
assert.strictEqual(makeEl('nav-weekly').classList.contains('active'), true, 'Sidebar nav active');
assert.strictEqual(makeEl('bnav-weekly').classList.contains('active'), true, 'Mobile tabbar active');

// 3. Live WFM Driver -> Target C. & two-way sync to Forecast
ctx.switchTab('daily');
ctx.selectForecastDay(2);
makeEl('wfm-adt').value = '415';
makeEl('wfm-ipts').value = '1.83';
makeEl('wfm-iplh').value = '11.85';
ctx.onWfmInput('driver');
assert.strictEqual(vm.runInContext('state.wfm.targetC', ctx), 64.0, 'Target C. auto-calc');
assert.strictEqual(vm.runInContext('state.dailyForecast[2].adt', ctx), 415, 'Two-way sync to Forecast');

// 4. OPEN > MID > CLOSE ordering
const types = ctx.getOrderedShifts().map(x => x.s.type);
assert.strictEqual(types.join(','), 'OPEN,OPEN,MID,CLOSE', 'Shifts ordered OPEN > MID > CLOSE');

// 5. Labor Rule Guardrails (CLOSE->OPEN, 0 OFF, Leave Clash + Auto-Fix)
vm.runInContext(`
  state.weeklyRoster['emp-1'] = ['CLOSE', 'OPEN', 'OPEN', 'OPEN', 'OPEN', 'OPEN', 'OPEN'];
  state.weeklyUnavailable['emp-1'] = [false, false, true, false, false, false, false];
`, ctx);
const g = ctx.evaluateWeeklyGuardrails();
assert.ok(g.restIssues.some(x => x.empId === 'emp-1' && x.fromDay === 0 && x.toDay === 1), 'Detect CLOSE->OPEN rest issue');
assert.ok(g.noOffIssues.some(x => x.empId === 'emp-1'), 'Detect 0 OFF issue');
assert.ok(g.unavailClashes.some(x => x.empId === 'emp-1' && x.dayIdx === 2), 'Detect leave clash');
ctx.autoFixUnavailableClashes();
assert.strictEqual(vm.runInContext("state.weeklyRoster['emp-1'][2]", ctx), 'OFF', 'Auto-fix sets clash to OFF');

// 6. Lock shift & MID shift in autoBalanceVTI
vm.runInContext(`
  state.shifts = [
    { role: 'ASM', type: 'OPEN', start: 360, end: 900, breakStart: 600, ncBlocks: [], locked: true },
    { role: 'HL',  type: 'MID',  start: 480, end: 1020, breakStart: 660, ncBlocks: [], locked: false }
  ];
  state.wfm.targetC = 13.0;
  state.config.vtiTarget = 0;
`, ctx);
ctx.autoBalanceVTI();
assert.strictEqual(vm.runInContext('state.shifts[0].end', ctx), 900, 'Locked shift remains untouched');
assert.ok(vm.runInContext('state.shifts[1].end', ctx) < 1020, 'Unlocked MID shift trimmed');

// 7. Scenario persistence (including weeklyUnavailable)
vm.runInContext("state.weeklyUnavailable['emp-1'] = [true, false, false, false, false, false, false];", ctx);
makeEl('scenario-name').value = 'V3Plan';
ctx.saveScenario();
vm.runInContext("state.weeklyUnavailable['emp-1'] = [false, false, false, false, false, false, false];", ctx);
makeEl('scenario-select').value = 'V3Plan';
ctx.loadScenario();
assert.strictEqual(vm.runInContext("state.weeklyUnavailable['emp-1'][0]", ctx), true, 'Scenario restores weeklyUnavailable');

// 8. 5-KPI Scorecard (Pure Hours & Ops — Zero Cost)
const kpis = ctx.evaluateFiveKpis();
assert.strictEqual(kpis.list.length, 5, 'Should return exactly 5 pure-ops KPIs');
ctx.switchTab('dashboard');
assert.ok(makeEl('kpi-scorecard-grid').innerHTML.includes('VTI%'), 'Scorecard renders VTI%');
assert.ok(!makeEl('kpi-scorecard-grid').innerHTML.includes('฿'), 'Zero currency/cost in KPI scorecard');

// 9. Modal close safety
makeEl('sync-modal').classList.remove('hidden');
ctx.closeSyncModal();
assert.strictEqual(makeEl('sync-modal').classList.contains('hidden'), true);
makeEl('optimize-modal').classList.remove('hidden');
ctx.closeOptimizeModal();
assert.strictEqual(makeEl('optimize-modal').classList.contains('hidden'), true);

console.log('PASS: tests/core.test.js (v3.1.0) all 9 suites passed');
