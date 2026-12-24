export type ShiftType = 'OPEN' | 'MID' | 'CLOSE';
export type Role = 'ASM' | 'HL' | 'SSV' | 'FT' | 'PT';
export type WeeklyShiftCode = 'OFF' | 'OPEN' | 'MID' | 'CLOSE' | 'PART';
export type TabId = 'daily' | 'weekly' | 'forecast' | 'dashboard' | 'settings';
export type ThemeMode = 'light' | 'dark';
export type Lang = 'en' | 'th';
export type KpiStatus = 'green' | 'amber' | 'red';

export interface NcBlock {
  start: number; // minutes from midnight
  end: number;
  label: string;
}

export interface Shift {
  id: string;
  type: ShiftType;
  role: Role;
  start: number;
  end: number;
  breakStart: number | null;
  ncBlocks: NcBlock[];
  locked?: boolean;
  aiAssigned?: boolean;
}

export interface StoreConfig {
  name: string;
  manpower: number;
  minFloor: number;
  opStart: number;
  opEnd: number;
  workStart: number;
  workEnd: number;
  peakStart: number;
  peakEnd: number;
  vtiTarget: number;
  vtiTolerance: number;
  ncBudgetPct: number;
}

export interface WfmDrivers {
  adt: number;
  ipts: number;
  iplh: number;
  targetC: number;
}

export interface DailyForecastRow {
  day: string;
  forecastAdt: number;
  actualAdt: number | null;
  ipts: number;
  iplh: number;
  targetC: number;
}

export interface StaffMember {
  id: string;
  name: string;
  role: Role;
  maxHrs: number;
  shifts: WeeklyShiftCode[]; // 7 days Mon..Sun
  unavailable: boolean[];    // 7 days Mon..Sun
}

export interface ScenarioSnapshot {
  name: string;
  savedAt: string;
  activeDay: number;
  wfm: WfmDrivers;
  shifts: Shift[];
  weeklyStaff: StaffMember[];
}

export interface AppState {
  version: string;
  activeDay: number; // 0=Mon .. 6=Sun
  config: StoreConfig;
  wfm: WfmDrivers;
  shifts: Shift[];
  dailyForecast: DailyForecastRow[];
  weeklyStaff: StaffMember[];
  scenarios: ScenarioSnapshot[];
}

export interface SlotCoverage {
  t: number;
  isOp: boolean;
  isPeak: boolean;
  floor: number;
  nc: number;
  brk: number;
  underMin: boolean;
}

export interface ScheduleEvaluation {
  slots: SlotCoverage[];
  floorHrs: number;
  ncHrs: number;
  totalPaidHrs: number;
  targetC: number;
  vtiPct: number;
  actualIplh: number;
  ncPct: number;
  underMinSlots: number;
  peakViolations: number;
  violations: string[];
  vtiStatus: KpiStatus;
  iplhStatus: KpiStatus;
  ncStatus: KpiStatus;
}

export interface WeeklyDayStats {
  dayIdx: number;
  day: string;
  targetC: number;
  scheduledHrs: number;
  vtiPct: number;
  openCount: number;
  midCount: number;
  closeCount: number;
  partCount: number;
  missingOpen: boolean;
  missingClose: boolean;
}

export interface WeeklyGuardrails {
  issues: string[];
  overtimeStaff: string[];
  leaveConflicts: string[];
  coverageGaps: string[];
}

export interface KpiHealthSummary {
  score: number;
  total: number;
  vtiStatus: KpiStatus;
  iplhStatus: KpiStatus;
  ncStatus: KpiStatus;
  faStatus: KpiStatus;
  complianceStatus: KpiStatus;
  avgFaPct: number | null;
}

export interface OptimizeOption {
  name: string;
  engine: string;
  shifts: Shift[];
  floorHrs: number;
  ncHrs: number;
  vtiPct: number;
  floorViolations: number;
  peakViolations: number;
}
