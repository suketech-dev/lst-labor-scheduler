import type {
  AppState,
  KpiHealthSummary,
  KpiStatus,
  OptimizeOption,
  Role,
  ScheduleEvaluation,
  Shift,
  ShiftType,
  SlotCoverage,
  WeeklyDayStats,
  WeeklyGuardrails,
  WeeklyShiftCode,
} from '../types/wfm';

export const APP_VERSION = '6.0.0';
export const SLOT_SIZE = 30; // 30-min slots
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export const SHIFT_TYPES: ShiftType[] = ['OPEN', 'MID', 'CLOSE'];
export const ROLES: Role[] = ['ASM', 'HL', 'SSV', 'FT', 'PT'];
export const WEEKLY_CODES: WeeklyShiftCode[] = ['OFF', 'OPEN', 'MID', 'CLOSE', 'PART'];

const SHIFT_ORDER: Record<ShiftType, number> = { OPEN: 0, MID: 1, CLOSE: 2 };
const WEEKLY_CODE_HRS: Record<WeeklyShiftCode, number> = {
  OFF: 0,
  OPEN: 8,
  MID: 8,
  CLOSE: 8,
  PART: 5,
};

export function roundHalf(n: number): number {
  return Math.round(n * 2) / 2;
}

export function calcTargetC(adt: number, ipts: number, iplh: number): number {
  if (!iplh || iplh <= 0 || adt <= 0 || ipts <= 0) return 0;
  return roundHalf((adt * ipts) / iplh);
}

export function fmtTime(mins: number | null): string {
  if (mins === null || Number.isNaN(mins)) return 'None';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function getOrderedShifts(shifts: Shift[]): Shift[] {
  return [...shifts].sort((a, b) => {
    const oa = SHIFT_ORDER[a.type] ?? 9;
    const ob = SHIFT_ORDER[b.type] ?? 9;
    if (oa !== ob) return oa - ob;
    return a.start - b.start;
  });
}

export function isInNc(shift: Shift, slotMin: number): boolean {
  return (shift.ncBlocks || []).some((b) => slotMin >= b.start && slotMin < b.end);
}

export function shiftPaidHours(shift: Shift): number {
  const gross = Math.max(0, (shift.end - shift.start) / 60);
  const brk = shift.breakStart !== null ? 1 : 0;
  return Math.max(0, gross - brk);
}

export function shiftNcHours(shift: Shift): number {
  return (shift.ncBlocks || []).reduce((acc, b) => acc + Math.max(0, (b.end - b.start) / 60), 0);
}

export function calcForecastAccuracy(forecastAdt: number, actualAdt: number | null): number | null {
  if (actualAdt === null || actualAdt <= 0) return null;
  const err = Math.abs(actualAdt - forecastAdt) / actualAdt;
  return Math.max(0, (1 - err) * 100);
}

export function evaluateSchedule(state: AppState): ScheduleEvaluation {
  const { config: c, wfm, shifts } = state;
  const slots: SlotCoverage[] = [];
  let underMinSlots = 0;
  let peakViolations = 0;

  for (let t = c.workStart; t < c.workEnd; t += SLOT_SIZE) {
    const isOp = t >= c.opStart && t < c.opEnd;
    const isPeak = t >= c.peakStart && t < c.peakEnd;
    let floor = 0;
    let nc = 0;
    let brk = 0;

    for (const s of shifts) {
      if (t < s.start || t >= s.end) continue;
      const onBrk = s.breakStart !== null && t >= s.breakStart && t < s.breakStart + 60;
      const onNc = isInNc(s, t);
      if (onBrk) {
        brk += 1;
        if (isPeak) peakViolations += 1;
      } else if (onNc) {
        nc += 1;
        if (isPeak) peakViolations += 1;
      } else {
        floor += 1;
      }
    }

    const underMin = isOp && floor < c.minFloor;
    if (underMin) underMinSlots += 1;
    slots.push({ t, isOp, isPeak, floor, nc, brk, underMin });
  }

  let totalPaidHrs = 0;
  let ncHrs = 0;
  for (const s of shifts) {
    totalPaidHrs += shiftPaidHours(s);
    ncHrs += shiftNcHours(s);
  }
  const floorHrs = Math.max(0, totalPaidHrs - ncHrs);
  const targetC = wfm.targetC || calcTargetC(wfm.adt, wfm.ipts, wfm.iplh);
  const vtiPct = targetC > 0 ? ((floorHrs - targetC) / targetC) * 100 : 0;
  const actualIplh = totalPaidHrs > 0 ? (wfm.adt * wfm.ipts) / totalPaidHrs : 0;
  const ncPct = totalPaidHrs > 0 ? (ncHrs / totalPaidHrs) * 100 : 0;

  const tol = c.vtiTolerance ?? 5;
  const vtiDiff = Math.abs(vtiPct - (c.vtiTarget ?? 0));
  const vtiStatus: KpiStatus = vtiDiff <= tol ? 'green' : vtiDiff <= tol * 1.8 ? 'amber' : 'red';
  const iplhStatus: KpiStatus =
    actualIplh >= wfm.iplh ? 'green' : actualIplh >= wfm.iplh * 0.92 ? 'amber' : 'red';
  const ncStatus: KpiStatus =
    ncPct <= c.ncBudgetPct ? 'green' : ncPct <= c.ncBudgetPct * 1.25 ? 'amber' : 'red';

  const violations: string[] = [];
  if (underMinSlots > 0) {
    violations.push(`${underMinSlots} slot(s) below min floor (${c.minFloor})`);
  }
  if (peakViolations > 0) {
    violations.push(`${peakViolations} break/NC overlap(s) during Peak (${fmtTime(c.peakStart)}–${fmtTime(c.peakEnd)})`);
  }

  return {
    slots,
    floorHrs,
    ncHrs,
    totalPaidHrs,
    targetC,
    vtiPct,
    actualIplh,
    ncPct,
    underMinSlots,
    peakViolations,
    violations,
    vtiStatus,
    iplhStatus,
    ncStatus,
  };
}

export function evaluateWeeklyDay(state: AppState, dayIdx: number): WeeklyDayStats {
  const fc = state.dailyForecast[dayIdx];
  const targetC = fc?.targetC ?? 32;
  let scheduledHrs = 0;
  let openCount = 0;
  let midCount = 0;
  let closeCount = 0;
  let partCount = 0;

  for (const st of state.weeklyStaff) {
    const code = st.shifts[dayIdx] ?? 'OFF';
    scheduledHrs += WEEKLY_CODE_HRS[code] ?? 0;
    if (code === 'OPEN') openCount += 1;
    else if (code === 'MID') midCount += 1;
    else if (code === 'CLOSE') closeCount += 1;
    else if (code === 'PART') partCount += 1;
  }

  const vtiPct = targetC > 0 ? ((scheduledHrs - targetC) / targetC) * 100 : 0;
  return {
    dayIdx,
    day: DAYS[dayIdx],
    targetC,
    scheduledHrs,
    vtiPct,
    openCount,
    midCount,
    closeCount,
    partCount,
    missingOpen: openCount === 0,
    missingClose: closeCount === 0,
  };
}

export function evaluateWeeklyGuardrails(state: AppState): WeeklyGuardrails {
  const overtimeStaff: string[] = [];
  const leaveConflicts: string[] = [];
  const coverageGaps: string[] = [];

  for (const st of state.weeklyStaff) {
    const hrs = st.shifts.reduce((a, code) => a + (WEEKLY_CODE_HRS[code] ?? 0), 0);
    if (hrs > st.maxHrs) {
      overtimeStaff.push(`${st.name} (${hrs}h / max ${st.maxHrs}h)`);
    }
    st.shifts.forEach((code, d) => {
      if (code !== 'OFF' && st.unavailable?.[d]) {
        leaveConflicts.push(`${st.name} scheduled ${code} on ${DAYS[d]} (unavailable)`);
      }
    });
  }

  for (let d = 0; d < 7; d++) {
    const ds = evaluateWeeklyDay(state, d);
    if (ds.missingOpen) coverageGaps.push(`${DAYS[d]}: missing OPEN`);
    if (ds.missingClose) coverageGaps.push(`${DAYS[d]}: missing CLOSE`);
  }

  return {
    issues: [...leaveConflicts, ...overtimeStaff, ...coverageGaps],
    overtimeStaff,
    leaveConflicts,
    coverageGaps,
  };
}

export function evaluateKpiHealth(state: AppState): KpiHealthSummary {
  const daily = evaluateSchedule(state);
  const guard = evaluateWeeklyGuardrails(state);
  const fas = state.dailyForecast
    .map((f) => calcForecastAccuracy(f.forecastAdt, f.actualAdt))
    .filter((v): v is number => v !== null);
  const avgFaPct = fas.length > 0 ? fas.reduce((a, b) => a + b, 0) / fas.length : null;
  const faStatus: KpiStatus =
    avgFaPct === null ? 'green' : avgFaPct >= 90 ? 'green' : avgFaPct >= 82 ? 'amber' : 'red';
  const complianceStatus: KpiStatus =
    daily.violations.length === 0 && guard.issues.length === 0
      ? 'green'
      : daily.underMinSlots > 0 || guard.leaveConflicts.length > 0
        ? 'red'
        : 'amber';

  const statuses = [daily.vtiStatus, daily.iplhStatus, daily.ncStatus, faStatus, complianceStatus];
  const score = statuses.filter((s) => s === 'green').length;
  return {
    score,
    total: 5,
    vtiStatus: daily.vtiStatus,
    iplhStatus: daily.iplhStatus,
    ncStatus: daily.ncStatus,
    faStatus,
    complianceStatus,
    avgFaPct,
  };
}

export function autoBalanceShifts(state: AppState): Shift[] {
  const nextShifts: Shift[] = state.shifts.map((s) => ({
    ...s,
    ncBlocks: s.ncBlocks.map((b) => ({ ...b })),
  }));
  const target = state.wfm.targetC || calcTargetC(state.wfm.adt, state.wfm.ipts, state.wfm.iplh);
  const { workStart, workEnd } = state.config;

  const getFloor = () =>
    nextShifts.reduce((a, s) => a + Math.max(0, shiftPaidHours(s) - shiftNcHours(s)), 0);

  for (let step = 0; step < 24; step++) {
    const diff = target - getFloor();
    if (Math.abs(diff) < 0.25) break;

    const editable = nextShifts.filter((s) => !s.locked);
    if (editable.length === 0) break;

    if (diff > 0) {
      // Prefer extending MID, then CLOSE, then OPEN
      const pref =
        editable.find((s) => s.type === 'MID' && s.end + SLOT_SIZE <= workEnd) ||
        editable.find((s) => s.type === 'CLOSE' && s.start - SLOT_SIZE >= workStart) ||
        editable.find((s) => s.end + SLOT_SIZE <= workEnd) ||
        editable.find((s) => s.start - SLOT_SIZE >= workStart);
      if (!pref) break;
      if (pref.type === 'CLOSE' && pref.start - SLOT_SIZE >= workStart) {
        pref.start -= SLOT_SIZE;
      } else if (pref.end + SLOT_SIZE <= workEnd) {
        pref.end += SLOT_SIZE;
      } else if (pref.start - SLOT_SIZE >= workStart) {
        pref.start -= SLOT_SIZE;
      }
    } else {
      const pref =
        editable.find((s) => s.type === 'MID' && s.end - s.start > 240) ||
        editable.find((s) => s.end - s.start > 240);
      if (!pref) break;
      pref.end -= SLOT_SIZE;
      if (pref.breakStart !== null && pref.breakStart + 60 > pref.end) {
        pref.breakStart = Math.max(pref.start + 60, pref.end - 90);
      }
    }
  }

  return getOrderedShifts(nextShifts);
}

export function buildLocalOptimizeOptions(state: AppState): OptimizeOption[] {
  const balanced = autoBalanceShifts(state);
  const evalBalanced = evaluateSchedule({ ...state, shifts: balanced });

  // Option 2: Peak-Protected Shift (ensure breaks stay outside peak)
  const peakSafe = balanced.map((s) => {
    if (s.locked) return s;
    let brk = s.breakStart;
    if (brk !== null && brk < state.config.peakEnd && brk + 60 > state.config.peakStart) {
      brk = Math.min(state.config.peakEnd + 30, s.end - 60);
    }
    return { ...s, breakStart: brk, aiAssigned: true };
  });
  const evalPeak = evaluateSchedule({ ...state, shifts: peakSafe });

  return [
    {
      name: 'Balanced VTI% Plan',
      engine: 'local-heuristic',
      shifts: balanced.map((s) => ({ ...s, aiAssigned: !s.locked })),
      floorHrs: evalBalanced.floorHrs,
      ncHrs: evalBalanced.ncHrs,
      vtiPct: evalBalanced.vtiPct,
      floorViolations: evalBalanced.underMinSlots,
      peakViolations: evalBalanced.peakViolations,
    },
    {
      name: 'Peak-Protected Coverage Plan',
      engine: 'local-heuristic',
      shifts: peakSafe,
      floorHrs: evalPeak.floorHrs,
      ncHrs: evalPeak.ncHrs,
      vtiPct: evalPeak.vtiPct,
      floorViolations: evalPeak.underMinSlots,
      peakViolations: evalPeak.peakViolations,
    },
  ];
}

export function exportScheduleCSV(state: AppState): string {
  const evalRes = evaluateSchedule(state);
  const lines: string[] = [
    'Store,Day,ADT,IPTs,IPLH Target,Target C,Floor Hrs,NC Hrs,Total Paid Hrs,VTI %,Actual IPLH,NC %',
    `"${state.config.name}",${DAYS[state.activeDay]},${state.wfm.adt},${state.wfm.ipts},${state.wfm.iplh},${evalRes.targetC.toFixed(1)},${evalRes.floorHrs.toFixed(1)},${evalRes.ncHrs.toFixed(1)},${evalRes.totalPaidHrs.toFixed(1)},${evalRes.vtiPct.toFixed(1)}%,${evalRes.actualIplh.toFixed(2)},${evalRes.ncPct.toFixed(1)}%`,
    '',
    'Shift Type,Role,Start,End,Break,Paid Hrs,NC Hrs,Locked',
    ...getOrderedShifts(state.shifts).map(
      (s) =>
        `${s.type},${s.role},${fmtTime(s.start)},${fmtTime(s.end)},${fmtTime(s.breakStart)},${shiftPaidHours(s).toFixed(1)},${shiftNcHours(s).toFixed(1)},${s.locked ? 'YES' : 'NO'}`
    ),
  ];
  return lines.join('\n');
}

export function createDefaultState(): AppState {
  const baseForecast = [
    { day: 'Mon', forecastAdt: 210, actualAdt: 215, ipts: 1.8, iplh: 11.8 },
    { day: 'Tue', forecastAdt: 205, actualAdt: 200, ipts: 1.8, iplh: 11.8 },
    { day: 'Wed', forecastAdt: 215, actualAdt: 218, ipts: 1.8, iplh: 11.8 },
    { day: 'Thu', forecastAdt: 220, actualAdt: null, ipts: 1.85, iplh: 11.8 },
    { day: 'Fri', forecastAdt: 245, actualAdt: null, ipts: 1.9, iplh: 12.0 },
    { day: 'Sat', forecastAdt: 270, actualAdt: null, ipts: 1.95, iplh: 12.2 },
    { day: 'Sun', forecastAdt: 255, actualAdt: null, ipts: 1.9, iplh: 12.0 },
  ].map((d) => ({ ...d, targetC: calcTargetC(d.forecastAdt, d.ipts, d.iplh) }));

  return {
    version: APP_VERSION,
    activeDay: 0,
    config: {
      name: 'Little Walk Rattanathibet',
      manpower: 6,
      minFloor: 2,
      opStart: 390,   // 06:30
      opEnd: 1050,    // 17:30
      workStart: 360, // 06:00
      workEnd: 1080,  // 18:00
      peakStart: 510, // 08:30
      peakEnd: 570,   // 09:30
      vtiTarget: 0,
      vtiTolerance: 5,
      ncBudgetPct: 8.0,
    },
    wfm: {
      adt: 210,
      ipts: 1.8,
      iplh: 11.8,
      targetC: 32,
    },
    shifts: [
      {
        id: 'sh-1',
        type: 'OPEN',
        role: 'ASM',
        start: 360,
        end: 900,
        breakStart: 600,
        ncBlocks: [{ start: 360, end: 390, label: 'Opening' }],
      },
      {
        id: 'sh-2',
        type: 'OPEN',
        role: 'HL',
        start: 360,
        end: 900,
        breakStart: 630,
        ncBlocks: [{ start: 360, end: 390, label: 'Opening' }],
      },
      {
        id: 'sh-3',
        type: 'MID',
        role: 'FT',
        start: 480,
        end: 960,
        breakStart: 690,
        ncBlocks: [],
      },
      {
        id: 'sh-4',
        type: 'CLOSE',
        role: 'SSV',
        start: 540,
        end: 1080,
        breakStart: 750,
        ncBlocks: [{ start: 1050, end: 1080, label: 'Closing' }],
      },
    ],
    dailyForecast: baseForecast,
    weeklyStaff: [
      { id: 'st-1', name: 'Nok (ASM)', role: 'ASM', maxHrs: 48, shifts: ['OPEN', 'OPEN', 'OPEN', 'OFF', 'OPEN', 'OPEN', 'OPEN'], unavailable: [false, false, false, true, false, false, false] },
      { id: 'st-2', name: 'Beam (HL)', role: 'HL', maxHrs: 48, shifts: ['OPEN', 'OPEN', 'OFF', 'OPEN', 'OPEN', 'OPEN', 'OPEN'], unavailable: [false, false, true, false, false, false, false] },
      { id: 'st-3', name: 'Fern (SSV)', role: 'SSV', maxHrs: 48, shifts: ['CLOSE', 'CLOSE', 'CLOSE', 'CLOSE', 'OFF', 'CLOSE', 'CLOSE'], unavailable: [false, false, false, false, true, false, false] },
      { id: 'st-4', name: 'Mint (FT)', role: 'FT', maxHrs: 48, shifts: ['MID', 'OFF', 'MID', 'MID', 'CLOSE', 'MID', 'MID'], unavailable: [false, true, false, false, false, false, false] },
      { id: 'st-5', name: 'Ploy (PT)', role: 'PT', maxHrs: 30, shifts: ['OFF', 'PART', 'PART', 'OFF', 'PART', 'PART', 'PART'], unavailable: [true, false, false, true, false, false, false] },
    ],
    scenarios: [],
  };
}
