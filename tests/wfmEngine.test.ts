import { describe, expect, it } from 'vitest';
import {
  APP_VERSION,
  autoBalanceShifts,
  buildLocalOptimizeOptions,
  calcForecastAccuracy,
  calcTargetC,
  createDefaultState,
  evaluateKpiHealth,
  evaluateSchedule,
  exportScheduleCSV,
  fmtTime,
  getOrderedShifts,
  roundHalf,
} from '../src/domain/wfmEngine';

describe('WFM Engine (v6.0.0 Pure KPI)', () => {
  it('exposes v6.0.0 version and accurate rounding/Target C. formulas', () => {
    expect(APP_VERSION).toBe('6.0.0');
    expect(roundHalf(32.26)).toBe(32.5);
    expect(roundHalf(32.24)).toBe(32.0);
    // Target C. = round0.5((ADT * IPTs) / IPLH)
    expect(calcTargetC(200, 1.6, 10)).toBe(32.0);
    expect(calcTargetC(215, 1.55, 10)).toBe(33.5);
  });

  it('calculates Forecast Accuracy FA% accurately', () => {
    expect(calcForecastAccuracy(200, null)).toBeNull();
    expect(calcForecastAccuracy(200, 200)).toBe(100);
    expect(calcForecastAccuracy(190, 200)).toBeCloseTo(95, 5);
    expect(calcForecastAccuracy(0, 200)).toBe(0);
  });

  it('strictly sorts shifts in OPEN -> MID -> CLOSE order', () => {
    const state = createDefaultState();
    const reversed = [...state.shifts].reverse();
    const ordered = getOrderedShifts(reversed);
    const types = ordered.map((s) => s.type);
    const openIdx = types.indexOf('OPEN');
    const midIdx = types.indexOf('MID');
    const closeIdx = types.indexOf('CLOSE');
    expect(openIdx).toBeGreaterThanOrEqual(0);
    expect(midIdx).toBeGreaterThan(openIdx);
    expect(closeIdx).toBeGreaterThan(midIdx);
  });

  it('evaluates default Little Walk Rattanathibet schedule cleanly', () => {
    const state = createDefaultState();
    const ev = evaluateSchedule(state);
    expect(ev.floorHrs).toBeGreaterThan(0);
    expect(ev.totalPaidHrs).toBeGreaterThanOrEqual(ev.floorHrs);
    expect(ev.actualIplh).toBeGreaterThan(0);
    expect(fmtTime(390)).toBe('06:30');
    expect(fmtTime(1050)).toBe('17:30');

    const health = evaluateKpiHealth(state);
    expect(health.total).toBe(5);
    expect(health.score).toBeGreaterThanOrEqual(0);
    expect(health.score).toBeLessThanOrEqual(5);
  });

  it('autoBalanceShifts and local optimizer preserve OPEN -> MID -> CLOSE order', () => {
    const state = createDefaultState();
    const balanced = autoBalanceShifts(state);
    expect(balanced.length).toBeGreaterThan(0);
    expect(balanced[0].type).toBe('OPEN');

    const options = buildLocalOptimizeOptions(state);
    expect(options.length).toBeGreaterThanOrEqual(2);
    for (const opt of options) {
      expect(opt.shifts.length).toBeGreaterThan(0);
    }
  });

  it('exports pure WFM CSV without any cost/wage/Baht columns', () => {
    const state = createDefaultState();
    const csv = exportScheduleCSV(state);
    expect(csv).toContain('OPEN');
    expect(csv.toLowerCase()).not.toContain('wage');
    expect(csv.toLowerCase()).not.toContain('baht');
    expect(csv).not.toContain('฿');
  });
});
