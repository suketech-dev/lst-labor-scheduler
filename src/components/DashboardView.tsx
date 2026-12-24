import React, { useEffect, useMemo, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { ArrowDown, ArrowUp, Download, Filter } from 'lucide-react';
import {
  DAYS,
  ROLES,
  calcForecastAccuracy,
  evaluateWeeklyDay,
  fmtTime,
  shiftNcHours,
  shiftPaidHours,
} from '../domain/wfmEngine';
import type {
  AppState,
  KpiHealthSummary,
  KpiStatus,
  Lang,
  Role,
  ScheduleEvaluation,
  ThemeMode,
  WeeklyShiftCode,
} from '../types/wfm';

interface DashboardViewProps {
  state: AppState;
  evaluation: ScheduleEvaluation;
  kpiHealth: KpiHealthSummary;
  lang: Lang;
  theme: ThemeMode;
}

type ScopeMode = 'today' | 'week';
type TableMode = 'daily' | 'staff';
type StatusFilter = 'ALL' | 'OK' | 'WARN' | 'ALERT';

const CODE_HOURS: Record<WeeklyShiftCode, number> = {
  OFF: 0,
  OPEN: 8,
  MID: 8,
  CLOSE: 8,
  PART: 5,
};

function statusPillClass(status: KpiStatus): string {
  if (status === 'green') return 'gh-pill gh-pill-success';
  if (status === 'amber') return 'gh-pill gh-pill-warning';
  return 'gh-pill gh-pill-danger';
}

function statusLabel(status: KpiStatus, lang: Lang): string {
  if (status === 'green') return lang === 'th' ? 'ผ่านเกณฑ์' : 'Healthy';
  if (status === 'amber') return lang === 'th' ? 'เฝ้าระวัง' : 'Warning';
  return lang === 'th' ? 'ต้องแก้ไข' : 'Action Needed';
}

function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  evaluation,
  kpiHealth,
  lang,
  theme,
}) => {
  const [scope, setScope] = useState<ScopeMode>('week');
  const [tableMode, setTableMode] = useState<TableMode>('daily');
  const [dayFilter, setDayFilter] = useState<string>('ALL');
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  const [sortField, setSortField] = useState<string>('dayIdx');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const coverageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const weeklyCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mixCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const coverageChartRef = useRef<Chart | null>(null);
  const weeklyChartRef = useRef<Chart | null>(null);
  const mixChartRef = useRef<Chart | null>(null);

  const weekStats = useMemo(() => DAYS.map((_, idx) => evaluateWeeklyDay(state, idx)), [state]);

  const weeklyTotals = useMemo(() => {
    const target = weekStats.reduce((a, d) => a + d.targetC, 0);
    const scheduled = weekStats.reduce((a, d) => a + d.scheduledHrs, 0);
    const vti = target > 0 ? ((scheduled - target) / target) * 100 : 0;
    const totalItems = state.dailyForecast.reduce((a, r) => a + r.forecastAdt * r.ipts, 0);
    const iplh = scheduled > 0 ? totalItems / scheduled : 0;
    const gapDays = weekStats.filter((d) => d.missingOpen || d.missingClose).length;
    return { target, scheduled, vti, iplh, gapDays };
  }, [weekStats, state.dailyForecast]);

  const shiftMix = useMemo(() => {
    let openHrs = 0;
    let midHrs = 0;
    let closeHrs = 0;
    let ncHrs = 0;
    for (const s of state.shifts) {
      const paid = shiftPaidHours(s);
      const nc = shiftNcHours(s);
      const floor = Math.max(0, paid - nc);
      ncHrs += nc;
      if (s.type === 'OPEN') openHrs += floor;
      else if (s.type === 'MID') midHrs += floor;
      else closeHrs += floor;
    }
    return { openHrs, midHrs, closeHrs, ncHrs };
  }, [state.shifts]);

  const dailyRows = useMemo(() => {
    return weekStats
      .map((ds) => {
        const fc = state.dailyForecast[ds.dayIdx];
        const fa = fc ? calcForecastAccuracy(fc.forecastAdt, fc.actualAdt) : null;
        const deltaHrs = ds.scheduledHrs - ds.targetC;
        const rowStatus: 'OK' | 'WARN' | 'ALERT' =
          ds.missingOpen || ds.missingClose
            ? 'ALERT'
            : Math.abs(ds.vtiPct) > state.config.vtiTolerance
              ? 'WARN'
              : 'OK';
        return {
          dayIdx: ds.dayIdx,
          day: ds.day,
          forecastAdt: fc?.forecastAdt ?? 0,
          actualAdt: fc?.actualAdt ?? null,
          targetC: ds.targetC,
          scheduledHrs: ds.scheduledHrs,
          deltaHrs,
          vtiPct: ds.vtiPct,
          faPct: fa,
          coverageNote:
            ds.missingOpen && ds.missingClose
              ? 'No OPEN/CLOSE'
              : ds.missingOpen
                ? 'No OPEN'
                : ds.missingClose
                  ? 'No CLOSE'
                  : 'Covered',
          status: rowStatus,
        };
      })
      .filter((r) => (dayFilter === 'ALL' ? true : r.day === dayFilter))
      .filter((r) => (statusFilter === 'ALL' ? true : r.status === statusFilter));
  }, [weekStats, state.dailyForecast, state.config.vtiTolerance, dayFilter, statusFilter]);

  const staffRows = useMemo(() => {
    return state.weeklyStaff
      .filter((st) => (roleFilter === 'ALL' ? true : st.role === roleFilter))
      .map((st) => {
        const workDays = st.shifts.filter((c) => c !== 'OFF').length;
        const totalHrs = st.shifts.reduce((a, c) => a + (CODE_HOURS[c] ?? 0), 0);
        const utilPct = st.maxHrs > 0 ? (totalHrs / st.maxHrs) * 100 : 0;
        const conflicts = st.shifts.filter((c, i) => c !== 'OFF' && st.unavailable?.[i]).length;
        const rowStatus: 'OK' | 'WARN' | 'ALERT' =
          conflicts > 0 || totalHrs > st.maxHrs ? 'ALERT' : utilPct >= 90 ? 'WARN' : 'OK';
        return {
          id: st.id,
          name: st.name,
          role: st.role,
          workDays,
          totalHrs,
          maxHrs: st.maxHrs,
          utilPct,
          conflicts,
          status: rowStatus,
        };
      })
      .filter((r) => (statusFilter === 'ALL' ? true : r.status === statusFilter));
  }, [state.weeklyStaff, roleFilter, statusFilter]);

  const sortedDailyRows = useMemo(() => {
    const copy = [...dailyRows];
    copy.sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortField];
      const bv = (b as Record<string, unknown>)[sortField];
      const an = typeof av === 'number' ? av : av === null ? -Infinity : String(av);
      const bn = typeof bv === 'number' ? bv : bv === null ? -Infinity : String(bv);
      if (an < bn) return sortDir === 'asc' ? -1 : 1;
      if (an > bn) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [dailyRows, sortField, sortDir]);

  const sortedStaffRows = useMemo(() => {
    const copy = [...staffRows];
    copy.sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortField];
      const bv = (b as Record<string, unknown>)[sortField];
      const an = typeof av === 'number' ? av : String(av ?? '');
      const bn = typeof bv === 'number' ? bv : String(bv ?? '');
      if (an < bn) return sortDir === 'asc' ? -1 : 1;
      if (an > bn) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [staffRows, sortField, sortDir]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const handleSwitchTableMode = (mode: TableMode) => {
    setTableMode(mode);
    setSortField(mode === 'daily' ? 'dayIdx' : 'utilPct');
    setSortDir(mode === 'daily' ? 'asc' : 'desc');
  };

  const renderSortIcon = (field: string) => {
    if (sortField !== field) return null;
    return sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />;
  };

  const handleExportKpiCsv = () => {
    if (tableMode === 'daily') {
      const header = 'Day,ForecastADT,ActualADT,TargetC_Hrs,Scheduled_Hrs,Delta_Hrs,VTI_Pct,FA_Pct,Coverage,Status';
      const rows = sortedDailyRows.map(
        (r) =>
          `${r.day},${r.forecastAdt},${r.actualAdt ?? ''},${r.targetC.toFixed(1)},${r.scheduledHrs.toFixed(1)},${r.deltaHrs.toFixed(1)},${r.vtiPct.toFixed(1)},${r.faPct !== null ? r.faPct.toFixed(1) : ''},${r.coverageNote},${r.status}`
      );
      downloadCsv('lst-kpi-daily-breakdown.csv', [header, ...rows].join('\n'));
    } else {
      const header = 'Name,Role,WorkDays,Scheduled_Hrs,Max_Hrs,Utilization_Pct,LeaveConflicts,Status';
      const rows = sortedStaffRows.map(
        (r) =>
          `"${r.name}",${r.role},${r.workDays},${r.totalHrs.toFixed(1)},${r.maxHrs},${r.utilPct.toFixed(1)},${r.conflicts},${r.status}`
      );
      downloadCsv('lst-kpi-staff-utilization.csv', [header, ...rows].join('\n'));
    }
  };

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue('--fg').trim() || 'currentColor';
    const muted = styles.getPropertyValue('--muted').trim() || 'gray';
    const border = styles.getPropertyValue('--border').trim() || 'lightgray';
    const surface = styles.getPropertyValue('--surface').trim() || 'white';
    const accent = styles.getPropertyValue('--accent').trim() || 'steelblue';
    const danger = styles.getPropertyValue('--danger').trim() || 'crimson';
    const teal = styles.getPropertyValue('--teal').trim() || 'teal';
    const openColor = styles.getPropertyValue('--gantt-open-bg').trim() || 'seagreen';
    const midColor = styles.getPropertyValue('--gantt-mid-bg').trim() || 'darkorange';
    const closeColor = styles.getPropertyValue('--gantt-close-bg').trim() || 'rebeccapurple';

    if (coverageCanvasRef.current) {
      coverageChartRef.current?.destroy();
      const opSlots = evaluation.slots.filter((s) => s.isOp);
      coverageChartRef.current = new Chart(coverageCanvasRef.current, {
        type: 'bar',
        data: {
          labels: opSlots.map((s) => fmtTime(s.t)),
          datasets: [
            {
              type: 'bar',
              label: lang === 'th' ? 'พนักงานหน้าฟลอร์' : 'Floor Staff',
              data: opSlots.map((s) => s.floor),
              backgroundColor: opSlots.map((s) =>
                s.underMin ? danger : s.isPeak ? midColor : accent
              ),
              borderRadius: 4,
              maxBarThickness: 18,
            },
            {
              type: 'line',
              label: lang === 'th' ? 'ขั้นต่ำหน้าฟลอร์' : 'Min Floor',
              data: opSlots.map(() => state.config.minFloor),
              borderColor: danger,
              borderDash: [4, 4],
              borderWidth: 2,
              pointRadius: 0,
              fill: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: muted, boxWidth: 10, font: { size: 11 } },
            },
          },
          scales: {
            x: {
              ticks: { color: muted, font: { size: 11 }, maxRotation: 0, autoSkip: true },
              grid: { display: false },
            },
            y: {
              beginAtZero: true,
              suggestedMax: Math.max(5, state.config.manpower),
              ticks: { color: muted, stepSize: 1, font: { size: 11 } },
              grid: { color: border },
            },
          },
        },
      });
    }

    if (weeklyCanvasRef.current) {
      weeklyChartRef.current?.destroy();
      const activeWeek = dayFilter === 'ALL' ? weekStats : weekStats.filter((d) => d.day === dayFilter);
      weeklyChartRef.current = new Chart(weeklyCanvasRef.current, {
        type: 'bar',
        data: {
          labels: activeWeek.map((d) => d.day),
          datasets: [
            {
              label: lang === 'th' ? 'ชั่วโมงที่จัด (Scheduled)' : 'Scheduled Hrs',
              data: activeWeek.map((d) => Number(d.scheduledHrs.toFixed(1))),
              backgroundColor: accent,
              borderRadius: 4,
              maxBarThickness: 24,
            },
            {
              label: lang === 'th' ? 'เป้าหมาย (Target C.)' : 'Target C. Hrs',
              data: activeWeek.map((d) => Number(d.targetC.toFixed(1))),
              backgroundColor: openColor,
              borderRadius: 4,
              maxBarThickness: 24,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: muted, boxWidth: 10, font: { size: 11 } },
            },
          },
          scales: {
            x: {
              ticks: { color: fg, font: { size: 11 } },
              grid: { display: false },
            },
            y: {
              beginAtZero: true,
              ticks: { color: muted, font: { size: 11 } },
              grid: { color: border },
            },
          },
        },
      });
    }

    if (mixCanvasRef.current) {
      mixChartRef.current?.destroy();
      mixChartRef.current = new Chart(mixCanvasRef.current, {
        type: 'doughnut',
        data: {
          labels: ['OPEN Floor', 'MID Floor', 'CLOSE Floor', 'NC Hours'],
          datasets: [
            {
              data: [
                Number(shiftMix.openHrs.toFixed(1)),
                Number(shiftMix.midHrs.toFixed(1)),
                Number(shiftMix.closeHrs.toFixed(1)),
                Number(shiftMix.ncHrs.toFixed(1)),
              ],
              backgroundColor: [openColor, midColor, closeColor, teal],
              borderColor: surface,
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          cutout: '62%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: fg, boxWidth: 10, padding: 12, font: { size: 11 } },
            },
          },
        },
      });
    }

    return () => {
      coverageChartRef.current?.destroy();
      weeklyChartRef.current?.destroy();
      mixChartRef.current?.destroy();
    };
  }, [state, evaluation, weekStats, shiftMix, dayFilter, lang, theme]);

  const kpiCards: {
    title: string;
    value: string;
    delta: string;
    status: KpiStatus;
  }[] =
    scope === 'today'
      ? [
          {
            title: 'VTI%',
            value: `${evaluation.vtiPct >= 0 ? '+' : ''}${evaluation.vtiPct.toFixed(1)}%`,
            delta: `Target ${state.config.vtiTarget}% (±${state.config.vtiTolerance}%)`,
            status: kpiHealth.vtiStatus,
          },
          {
            title: 'Actual IPLH',
            value: evaluation.actualIplh.toFixed(1),
            delta: `Target >= ${state.wfm.iplh.toFixed(1)}`,
            status: kpiHealth.iplhStatus,
          },
          {
            title: 'NC% Share',
            value: `${evaluation.ncPct.toFixed(1)}%`,
            delta: `Budget <= ${state.config.ncBudgetPct}%`,
            status: kpiHealth.ncStatus,
          },
          {
            title: 'Forecast Acc.',
            value: kpiHealth.avgFaPct !== null ? `${kpiHealth.avgFaPct.toFixed(1)}%` : '—',
            delta: 'Target >= 90%',
            status: kpiHealth.faStatus,
          },
          {
            title: lang === 'th' ? 'ความถูกต้องกฎ' : 'Compliance',
            value: evaluation.violations.length === 0 ? '100%' : `${evaluation.violations.length} Alert`,
            delta: `Min ${state.config.minFloor} • Peak safe`,
            status: kpiHealth.complianceStatus,
          },
        ]
      : [
          {
            title: lang === 'th' ? 'VTI% สัปดาห์' : 'Weekly VTI%',
            value: `${weeklyTotals.vti >= 0 ? '+' : ''}${weeklyTotals.vti.toFixed(1)}%`,
            delta: `${weeklyTotals.scheduled.toFixed(1)}h / ${weeklyTotals.target.toFixed(1)}h`,
            status:
              Math.abs(weeklyTotals.vti) <= state.config.vtiTolerance
                ? 'green'
                : Math.abs(weeklyTotals.vti) <= state.config.vtiTolerance * 2
                  ? 'amber'
                  : 'red',
          },
          {
            title: lang === 'th' ? 'IPLH เฉลี่ย' : 'Est. Weekly IPLH',
            value: weeklyTotals.iplh.toFixed(1),
            delta: `Goal >= ${state.wfm.iplh.toFixed(1)}`,
            status: weeklyTotals.iplh >= state.wfm.iplh ? 'green' : 'amber',
          },
          {
            title: 'NC% Share',
            value: `${evaluation.ncPct.toFixed(1)}%`,
            delta: `Budget <= ${state.config.ncBudgetPct}%`,
            status: kpiHealth.ncStatus,
          },
          {
            title: 'Avg FA%',
            value: kpiHealth.avgFaPct !== null ? `${kpiHealth.avgFaPct.toFixed(1)}%` : '—',
            delta: 'Target >= 90%',
            status: kpiHealth.faStatus,
          },
          {
            title: lang === 'th' ? 'วันเปิด-ปิดครบ' : 'Coverage Days',
            value: `${7 - weeklyTotals.gapDays}/7`,
            delta:
              weeklyTotals.gapDays === 0
                ? 'All days covered'
                : `${weeklyTotals.gapDays} day gap`,
            status: weeklyTotals.gapDays === 0 ? 'green' : 'red',
          },
        ];

  return (
    <section role="tabpanel" className="space-y-4">
      {/* Header + Interactive Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)]">
              {lang === 'th' ? 'KPI Analytics' : 'KPI Analytics'}
            </h1>
            <span className={kpiHealth.score >= 4 ? 'gh-pill gh-pill-success' : 'gh-pill gh-pill-warning'}>
              Health {kpiHealth.score}/{kpiHealth.total}
            </span>
          </div>
          <p className="text-[12.5px] text-[var(--muted)] mt-0.5">
            {lang === 'th'
              ? 'วิเคราะห์ชั่วโมงแรงงาน ประสิทธิภาพ IPLH งบ NC% และความแม่นยำพยากรณ์ (Pure WFM)'
              : 'Interactive Hours, Productivity, Forecast Accuracy & Coverage Analytics (Zero Cost/Wage)'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="ln-seg" role="group" aria-label="KPI Scope">
            <button
              type="button"
              onClick={() => setScope('today')}
              className={`ln-seg-btn text-xs ${scope === 'today' ? 'active' : ''}`}
            >
              {lang === 'th' ? 'วันนี้' : 'Today'}
            </button>
            <button
              type="button"
              onClick={() => setScope('week')}
              className={`ln-seg-btn text-xs ${scope === 'week' ? 'active' : ''}`}
            >
              {lang === 'th' ? 'สัปดาห์' : 'Weekly'}
            </button>
          </div>
          <button type="button" onClick={handleExportKpiCsv} className="ln-btn ln-btn-secondary text-xs">
            <Download size={14} />
            <span>{lang === 'th' ? 'ส่งออก KPI CSV' : 'Export KPI'}</span>
          </button>
        </div>
      </div>

      {/* 5-KPI Executive Scorecard */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {kpiCards.map((card, i) => (
          <div
            key={card.title}
            className={`ln-card p-3.5 flex flex-col justify-between gap-2 ${
              i === 4 ? 'col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] font-medium text-[var(--muted)] leading-tight">{card.title}</span>
              <span className={statusPillClass(card.status)}>{statusLabel(card.status, lang)}</span>
            </div>
            <div className="text-[22px] font-bold tabular-nums text-[var(--fg)] tracking-[-0.02em]">
              {card.value}
            </div>
            <div className="text-[11px] text-[var(--muted)] tabular-nums truncate">{card.delta}</div>
          </div>
        ))}
      </div>

      {/* Interactive Chart Row (Primary + Secondary + Composition Doughnut) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="ln-card p-4 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[14px] font-semibold text-[var(--fg)]">
              {lang === 'th' ? 'กำลังคนหน้าฟลอร์ราย 30 นาที' : '30-Min Floor Coverage'}
            </h2>
            <span className="text-[11px] text-[var(--muted)] tabular-nums">
              {DAYS[state.activeDay]} • Min {state.config.minFloor}
            </span>
          </div>
          <div className="h-[230px] relative">
            <canvas ref={coverageCanvasRef} />
          </div>
        </div>

        <div className="ln-card p-4 lg:col-span-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[14px] font-semibold text-[var(--fg)]">
              {lang === 'th' ? 'Scheduled vs Target C.' : 'Weekly Hours vs Target'}
            </h2>
            <span className="text-[11px] text-[var(--muted)]">
              {dayFilter === 'ALL' ? 'Mon – Sun' : dayFilter}
            </span>
          </div>
          <div className="h-[230px] relative">
            <canvas ref={weeklyCanvasRef} />
          </div>
        </div>

        <div className="ln-card p-4 lg:col-span-3">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[14px] font-semibold text-[var(--fg)]">
              {lang === 'th' ? 'สัดส่วนชั่วโมงกะ' : 'Shift Hours Mix'}
            </h2>
            <span className="text-[11px] text-[var(--muted)] tabular-nums">
              {evaluation.totalPaidHrs.toFixed(1)}h
            </span>
          </div>
          <div className="h-[230px] relative">
            <canvas ref={mixCanvasRef} />
          </div>
        </div>
      </div>

      {/* Drill-Down Sortable Data Table */}
      <div className="ln-card overflow-hidden">
        <div className="ln-box-header flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="ln-seg" role="group" aria-label="Breakdown View">
              <button
                type="button"
                onClick={() => handleSwitchTableMode('daily')}
                className={`ln-seg-btn text-xs ${tableMode === 'daily' ? 'active' : ''}`}
              >
                {lang === 'th' ? 'รายวัน (Mon–Sun)' : 'By Day'}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchTableMode('staff')}
                className={`ln-seg-btn text-xs ${tableMode === 'staff' ? 'active' : ''}`}
              >
                {lang === 'th' ? 'รายพนักงาน' : 'By Staff'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={13} className="text-[var(--muted)] hidden sm:block" />
            {tableMode === 'daily' ? (
              <select
                aria-label="Filter by day"
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
                className="ln-input text-xs"
              >
                <option value="ALL">{lang === 'th' ? 'ทุกวัน' : 'All Days'}</option>
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            ) : (
              <select
                aria-label="Filter by role"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as 'ALL' | Role)}
                className="ln-input text-xs"
              >
                <option value="ALL">{lang === 'th' ? 'ทุกตำแหน่ง' : 'All Roles'}</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            )}
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="ln-input text-xs"
            >
              <option value="ALL">{lang === 'th' ? 'ทุกสถานะ' : 'All Status'}</option>
              <option value="OK">{lang === 'th' ? 'ผ่านเกณฑ์' : 'Healthy'}</option>
              <option value="WARN">{lang === 'th' ? 'เฝ้าระวัง' : 'Warning'}</option>
              <option value="ALERT">{lang === 'th' ? 'ต้องแก้ไข' : 'Alert'}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto bg-[var(--surface)]">
          {tableMode === 'daily' ? (
            <table className="w-full border-collapse min-w-[640px] text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)]">
                  {[
                    ['dayIdx', lang === 'th' ? 'วัน' : 'Day', 'text-left'],
                    ['forecastAdt', 'Forecast ADT', 'text-right'],
                    ['actualAdt', 'Actual ADT', 'text-right'],
                    ['targetC', 'Target C.', 'text-right'],
                    ['scheduledHrs', 'Scheduled', 'text-right'],
                    ['vtiPct', 'VTI%', 'text-right'],
                    ['faPct', 'FA%', 'text-right'],
                    ['status', lang === 'th' ? 'สถานะ' : 'Status', 'text-center'],
                  ].map(([field, label, align]) => (
                    <th key={field} className={`py-2.5 px-3 font-semibold ${align}`}>
                      <button
                        type="button"
                        onClick={() => handleSort(field)}
                        className="inline-flex items-center gap-1 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 justify-center hover:text-[var(--fg)]"
                      >
                        <span>{label}</span>
                        {renderSortIcon(field)}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-muted)]">
                {sortedDailyRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-6 text-center text-[var(--muted)]">
                      {lang === 'th' ? 'ไม่พบข้อมูลที่ตรงกับตัวกรอง' : 'No rows match the selected filters.'}
                    </td>
                  </tr>
                ) : (
                  sortedDailyRows.map((r) => (
                    <tr key={r.day} className="hover:bg-[var(--surface-2)]">
                      <td className="py-2.5 px-3 font-semibold text-[var(--fg)]">{r.day}</td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[var(--fg-2)]">
                        {r.forecastAdt}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[var(--fg-2)]">
                        {r.actualAdt ?? '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[var(--fg-2)]">
                        {r.targetC.toFixed(1)}h
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums font-medium text-[var(--fg)]">
                        {r.scheduledHrs.toFixed(1)}h
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[var(--fg)]">
                        {r.vtiPct >= 0 ? '+' : ''}
                        {r.vtiPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[var(--fg-2)]">
                        {r.faPct !== null ? `${r.faPct.toFixed(1)}%` : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={
                            r.status === 'OK'
                              ? 'gh-pill gh-pill-success'
                              : r.status === 'WARN'
                                ? 'gh-pill gh-pill-warning'
                                : 'gh-pill gh-pill-danger'
                          }
                        >
                          {r.status === 'OK' ? r.coverageNote : r.status === 'WARN' ? 'VTI' : r.coverageNote}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full border-collapse min-w-[600px] text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)]">
                  {[
                    ['name', lang === 'th' ? 'พนักงาน' : 'Staff', 'text-left'],
                    ['role', lang === 'th' ? 'ตำแหน่ง' : 'Role', 'text-left'],
                    ['workDays', lang === 'th' ? 'วันทำงาน' : 'Work Days', 'text-right'],
                    ['totalHrs', lang === 'th' ? 'ชั่วโมงที่จัด' : 'Scheduled', 'text-right'],
                    ['maxHrs', 'Max Hrs', 'text-right'],
                    ['utilPct', 'Utilization', 'text-right'],
                    ['status', lang === 'th' ? 'สถานะ' : 'Status', 'text-center'],
                  ].map(([field, label, align]) => (
                    <th key={field} className={`py-2.5 px-3 font-semibold ${align}`}>
                      <button
                        type="button"
                        onClick={() => handleSort(field)}
                        className="inline-flex items-center gap-1 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 justify-center hover:text-[var(--fg)]"
                      >
                        <span>{label}</span>
                        {renderSortIcon(field)}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-muted)]">
                {sortedStaffRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-[var(--muted)]">
                      {lang === 'th' ? 'ไม่พบพนักงานที่ตรงกับตัวกรอง' : 'No staff match the selected filters.'}
                    </td>
                  </tr>
                ) : (
                  sortedStaffRows.map((r) => (
                    <tr key={r.id} className="hover:bg-[var(--surface-2)]">
                      <td className="py-2.5 px-3 font-semibold text-[var(--fg)]">{r.name}</td>
                      <td className="py-2.5 px-3 text-[var(--muted)]">{r.role}</td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[var(--fg-2)]">
                        {r.workDays}/7
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums font-medium text-[var(--fg)]">
                        {r.totalHrs.toFixed(1)}h
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[var(--fg-2)]">
                        {r.maxHrs}h
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[var(--fg)]">
                        {r.utilPct.toFixed(0)}%
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={
                            r.status === 'OK'
                              ? 'gh-pill gh-pill-success'
                              : r.status === 'WARN'
                                ? 'gh-pill gh-pill-warning'
                                : 'gh-pill gh-pill-danger'
                          }
                        >
                          {r.conflicts > 0
                            ? `${r.conflicts} Leave Conflict`
                            : r.totalHrs > r.maxHrs
                              ? 'Over Max'
                              : r.status === 'WARN'
                                ? 'High Load'
                                : 'OK'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
};
