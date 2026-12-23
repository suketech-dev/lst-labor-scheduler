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

console.log('PASS: tests/core.test.js (v1.0.0) all assertions passed');
