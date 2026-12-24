import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import {
  DAYS,
  evaluateWeeklyDay,
  fmtTime,
} from '../domain/wfmEngine';
import type {
  AppState,
  KpiHealthSummary,
  KpiStatus,
  Lang,
  ScheduleEvaluation,
  ThemeMode,
} from '../types/wfm';

interface DashboardViewProps {
  state: AppState;
  evaluation: ScheduleEvaluation;
  kpiHealth: KpiHealthSummary;
  lang: Lang;
  theme: ThemeMode;
}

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

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  evaluation,
  kpiHealth,
  lang,
  theme,
}) => {
  const coverageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const weeklyCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const coverageChartRef = useRef<Chart | null>(null);
  const weeklyChartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue('--fg').trim() || 'currentColor';
    const muted = styles.getPropertyValue('--muted').trim() || 'gray';
    const border = styles.getPropertyValue('--border').trim() || 'lightgray';
    const accent = styles.getPropertyValue('--accent').trim() || 'steelblue';
    const danger = styles.getPropertyValue('--danger').trim() || 'crimson';
    const success = styles.getPropertyValue('--success').trim() || 'seagreen';
    const warning = styles.getPropertyValue('--warning').trim() || 'darkorange';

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
                s.underMin ? danger : s.isPeak ? warning : accent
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
              borderWidth: 1.5,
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
      const weekStats = DAYS.map((_, idx) => evaluateWeeklyDay(state, idx));
      weeklyChartRef.current = new Chart(weeklyCanvasRef.current, {
        type: 'bar',
        data: {
          labels: [...DAYS],
          datasets: [
            {
              label: lang === 'th' ? 'ชั่วโมงที่จัด (Scheduled)' : 'Scheduled Hrs',
              data: weekStats.map((d) => Number(d.scheduledHrs.toFixed(1))),
              backgroundColor: accent,
              borderRadius: 4,
              maxBarThickness: 22,
            },
            {
              label: lang === 'th' ? 'เป้าหมาย (Target C.)' : 'Target C. Hrs',
              data: weekStats.map((d) => Number(d.targetC.toFixed(1))),
              backgroundColor: success,
              borderRadius: 4,
              maxBarThickness: 22,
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

    return () => {
      coverageChartRef.current?.destroy();
      weeklyChartRef.current?.destroy();
    };
  }, [state, evaluation, lang, theme]);

  const kpiCards: {
    title: string;
    value: string;
    target: string;
    status: KpiStatus;
  }[] = [
    {
      title: 'VTI%',
      value: `${evaluation.vtiPct >= 0 ? '+' : ''}${evaluation.vtiPct.toFixed(1)}%`,
      target: `Target ${state.config.vtiTarget}% (±${state.config.vtiTolerance}%)`,
      status: kpiHealth.vtiStatus,
    },
    {
      title: 'Actual IPLH',
      value: evaluation.actualIplh.toFixed(1),
      target: `Target >= ${state.wfm.iplh.toFixed(1)}`,
      status: kpiHealth.iplhStatus,
    },
    {
      title: 'NC% Share',
      value: `${evaluation.ncPct.toFixed(1)}%`,
      target: `Budget <= ${state.config.ncBudgetPct}%`,
      status: kpiHealth.ncStatus,
    },
    {
      title: 'Forecast Acc. (FA%)',
      value: kpiHealth.avgFaPct !== null ? `${kpiHealth.avgFaPct.toFixed(1)}%` : '—',
      target: 'Target >= 90%',
      status: kpiHealth.faStatus,
    },
    {
      title: lang === 'th' ? 'ความถูกต้องกฎ (Compliance)' : 'Floor Compliance',
      value: `${evaluation.violations.length === 0 ? '100%' : `${evaluation.violations.length} Alert(s)`}`,
      target: `Min ${state.config.minFloor} Floor • No Peak Break`,
      status: kpiHealth.complianceStatus,
    },
  ];

  return (
    <section role="tabpanel" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)]">
            {lang === 'th' ? 'แดชบอร์ดวิเคราะห์ 5-KPI Store Health' : '5-KPI Store Health Analytics'}
          </h1>
          <p className="text-[12.5px] text-[var(--muted)] mt-0.5">
            {lang === 'th'
              ? 'สรุปสุขภาพชั่วโมงแรงงาน ประสิทธิภาพ IPLH งบ NC% และความแม่นยำพยากรณ์ (Pure WFM ไม่มีต้นทุน)'
              : 'Pure Hours, Productivity, Forecast Accuracy & Coverage WFM Scorecard (Zero Cost/Wage)'}
          </p>
        </div>
        <div className="ln-card px-3.5 py-2 flex items-center gap-2.5">
          <span className="text-xs text-[var(--muted)]">
            {lang === 'th' ? 'คะแนนรวม' : 'Health Score'}
          </span>
          <span className="text-[18px] font-bold tabular-nums text-[var(--fg)]">
            {kpiHealth.score}/{kpiHealth.total}
          </span>
        </div>
      </div>

      {/* 5-KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {kpiCards.map((card) => (
          <div key={card.title} className="ln-card p-3.5 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-[var(--muted)]">{card.title}</span>
              <span className={statusPillClass(card.status)}>{statusLabel(card.status, lang)}</span>
            </div>
            <div className="text-[22px] font-bold tabular-nums text-[var(--fg)] tracking-[-0.02em]">
              {card.value}
            </div>
            <div className="text-[11px] text-[var(--muted)] tabular-nums">{card.target}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="ln-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-semibold text-[var(--fg)]">
              {lang === 'th' ? 'กราฟกำลังคนหน้าฟลอร์ราย 30 นาที' : '30-Min Floor Coverage vs Min Floor'}
            </h2>
            <span className="text-[11px] text-[var(--muted)] tabular-nums">
              {DAYS[state.activeDay]} • {fmtTime(state.config.opStart)}–{fmtTime(state.config.opEnd)}
            </span>
          </div>
          <div className="h-[240px] relative">
            <canvas ref={coverageCanvasRef} />
          </div>
        </div>

        <div className="ln-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-semibold text-[var(--fg)]">
              {lang === 'th' ? 'ชั่วโมงที่จัด vs เป้าหมาย Target C. รายสัปดาห์' : 'Weekly Scheduled vs Target C. Hours'}
            </h2>
            <span className="text-[11px] text-[var(--muted)]">Mon – Sun</span>
          </div>
          <div className="h-[240px] relative">
            <canvas ref={weeklyCanvasRef} />
          </div>
        </div>
      </div>
    </section>
  );
};
