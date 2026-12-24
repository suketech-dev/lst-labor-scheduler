const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const code = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', 'app.js'), 'utf8');
const els = {};
function makeEl(id) {
  if (!els[id]) {
    els[id] = {
      id, value: '', textContent: '', innerHTML: '', className: '',
      disabled: false, style: {},
      classList: {
        _s: new Set(),
        add(...x) { x.forEach(i => this._s.add(i)); },
        remove(...x) { x.forEach(i => this._s.delete(i)); },
        toggle(x, f) { if (f === undefined) f = !this._s.has(x); f ? this._s.add(x) : this._s.delete(x); },
        contains(x) { return this._s.has(x); }
      },
      setAttribute() {}, getAttribute() { return ''; }, addEventListener() {}, focus() {}, scrollIntoView() {}
    };
  }
  return els[id];
}

const ctx = {
  console, Math, Number, String, Boolean, Array, Object, JSON, Date, Set, RegExp, parseFloat, parseInt, isNaN, isFinite,
  setTimeout: () => 1, clearTimeout: () => {},
  document: {
    documentElement: { lang: 'th' },
    getElementById: makeEl,
    querySelectorAll: () => [],
    addEventListener: () => {},
    createElement: () => makeEl('_t' + Math.random()),
    body: makeEl('body'),
    execCommand: () => true
  },
  window: { addEventListener: () => {}, location: { href: '' } },
  localStorage: { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } },
  navigator: { clipboard: { writeText: async () => {} } },
  Blob: class {}, URL: { createObjectURL: () => '', revokeObjectURL: () => {} }
};

vm.createContext(ctx);
vm.runInContext(code, ctx);

const r = ctx.evaluateSchedule();
assert.strictEqual(r.floorHrs, 29, 'Default floor hours should be 29');
assert.strictEqual(ctx.calcForecastAccuracy(360, 400), 90, 'FA% should be 90');

ctx.switchTab('weekly');
assert.strictEqual(makeEl('bnav-btn-weekly').classList.contains('active'), true, 'Mobile bottom nav sync');
assert.strictEqual(makeEl('tab-btn-weekly').className, 'folder-tab folder-tab-active', 'Desktop folder tab sync');

ctx.switchTab('daily');
ctx.selectForecastDay(2);
makeEl('wfm-adt').value = '415';
makeEl('wfm-ipts').value = '1.83';
makeEl('wfm-iplh').value = '11.85';
ctx.onWfmInput('driver');

assert.strictEqual(vm.runInContext('state.wfm.targetC', ctx), 64.0, 'Live Target C. auto-calc');
assert.strictEqual(vm.runInContext('state.dailyForecast[2].adt', ctx), 415, 'Two-way sync to Tab 3');

// Phase 2 (v1.5.0) Labor Rule Guardrails assertions
vm.runInContext(`
  state.weeklyRoster['emp-1'] = ['CLOSE', 'OPEN', 'OPEN', 'OPEN', 'OPEN', 'OPEN', 'OPEN']; // CLOSE->OPEN + 0 OFF
  state.weeklyUnavailable['emp-1'] = [false, false, true, false, false, false, false];      // Leave clash on Wed
`, ctx);
const g = ctx.evaluateWeeklyGuardrails();
assert.ok(g.restIssues.some(r => r.empId === 'emp-1' && r.fromDay === 0 && r.toDay === 1), 'Should detect CLOSE->OPEN rest issue');
assert.ok(g.noOffIssues.some(n => n.empId === 'emp-1'), 'Should detect 0 OFF weekly day-off issue');
assert.ok(g.unavailClashes.some(c => c.empId === 'emp-1' && c.dayIdx === 2), 'Should detect unavailable/leave clash');
ctx.autoFixUnavailableClashes();
assert.strictEqual(vm.runInContext("state.weeklyRoster['emp-1'][2]", ctx), 'OFF', 'Auto-fix should set leave clash day to OFF');

// Phase 3 (v2.0.0) Lock Shift & Live Dashboard assertions
ctx.toggleShiftLock(0);
assert.strictEqual(vm.runInContext('state.shifts[0].locked', ctx), true, 'Shift 0 should be locked');
const lockedEndBefore = vm.runInContext('state.shifts[0].end', ctx);
ctx.autoBalanceVTI();
assert.strictEqual(vm.runInContext('state.shifts[0].end', ctx), lockedEndBefore, 'Locked shift should remain untouched by autoBalanceVTI');

ctx.switchTab('dashboard');
assert.strictEqual(makeEl('tab-btn-dashboard').className, 'folder-tab folder-tab-active', 'Dashboard desktop tab active');
assert.strictEqual(makeEl('bnav-btn-dashboard').classList.contains('active'), true, 'Dashboard mobile nav active');
assert.ok(makeEl('dash-kpi-grid').innerHTML.includes('Total Scheduled Hours'), 'Dashboard KPIs rendered');
assert.ok(makeEl('dash-staff-table').innerHTML.includes('Staff'), 'Dashboard staff table rendered');

// v2.0.1 OPEN > MID > CLOSE display ordering assertion
vm.runInContext(`
  state.shifts = [
    { role: 'FT', type: 'CLOSE', start: 540, end: 1080, breakStart: 720, ncBlocks: [] },
    { role: 'HL', type: 'MID',   start: 480, end: 1020, breakStart: 660, ncBlocks: [] },
    { role: 'ASM', type: 'OPEN', start: 360, end: 900,  breakStart: 600, ncBlocks: [] }
  ];
`, ctx);
const orderedTypes = ctx.getOrderedShifts().map(x => x.s.type);
assert.strictEqual(orderedTypes.join(','), 'OPEN,MID,CLOSE', 'Shifts must display in OPEN > MID > CLOSE order');

// v2.1.0 MID shift autoBalanceVTI + Scenario weeklyUnavailable persistence
vm.runInContext(`
  state.shifts = [
    { role: 'HL', type: 'MID', start: 480, end: 1020, breakStart: 660, ncBlocks: [], locked: false }
  ];
  state.wfm.targetC = 6.0;
  state.config.vtiTarget = 0;
`, ctx);
const midEndBefore = vm.runInContext('state.shifts[0].end', ctx);
ctx.autoBalanceVTI();
assert.ok(vm.runInContext('state.shifts[0].end', ctx) < midEndBefore, 'autoBalanceVTI should trim unlocked MID shift when over target');

vm.runInContext(`
  state.weeklyUnavailable['emp-1'] = [true, false, false, false, false, false, false];
`, ctx);
makeEl('scenario-name').value = 'TestLeavePlan';
ctx.saveScenario();
vm.runInContext(`
  state.weeklyUnavailable['emp-1'] = [false, false, false, false, false, false, false];
`, ctx);
makeEl('scenario-select').value = 'TestLeavePlan';
ctx.loadScenario();
assert.strictEqual(vm.runInContext("state.weeklyUnavailable['emp-1'][0]", ctx), true, 'loadScenario must restore weeklyUnavailable leave flags');

// v2.1.2 Modal open/close & focus-restore safety checks
makeEl('sync-modal').classList.remove('hidden');
ctx.closeSyncModal();
assert.strictEqual(makeEl('sync-modal').classList.contains('hidden'), true, 'closeSyncModal should hide sync-modal');
makeEl('optimize-modal').classList.remove('hidden');
ctx.closeOptimizeModal();
assert.strictEqual(makeEl('optimize-modal').classList.contains('hidden'), true, 'closeOptimizeModal should hide optimize-modal');

console.log('PASS: tests/core.test.js (v2.1.2) all assertions passed');
