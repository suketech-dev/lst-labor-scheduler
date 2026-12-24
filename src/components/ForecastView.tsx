import React from 'react';
import { calcForecastAccuracy, calcTargetC } from '../domain/wfmEngine';
import type { AppState, DailyForecastRow, Lang } from '../types/wfm';

interface ForecastViewProps {
  state: AppState;
  lang: Lang;
  onUpdateForecastRow: (idx: number, patch: Partial<DailyForecastRow>) => void;
  onUpdateNcBudget: (pct: number) => void;
}

export const ForecastView: React.FC<ForecastViewProps> = ({
  state,
  lang,
  onUpdateForecastRow,
  onUpdateNcBudget,
}) => {
  const fas = state.dailyForecast
    .map((r) => calcForecastAccuracy(r.forecastAdt, r.actualAdt))
    .filter((v): v is number => v !== null);
  const avgFa = fas.length > 0 ? fas.reduce((a, b) => a + b, 0) / fas.length : null;
  const totalTarget = state.dailyForecast.reduce((a, r) => a + r.targetC, 0);

  return (
    <section role="tabpanel" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)]">
            {lang === 'th' ? 'พยากรณ์ยอดขาย & งบชั่วโมง NC%' : 'Forecast Accuracy & NC% Budget'}
          </h1>
          <p className="text-xs text-[var(--muted)] tabular-nums mt-0.5">
            Weekly Target C. {totalTarget.toFixed(1)}h • Avg FA%{' '}
            {avgFa !== null ? `${avgFa.toFixed(1)}%` : '—'}
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
          NC% Budget Cap
          <input
            type="number"
            min={0}
            max={30}
            step={0.5}
            value={state.config.ncBudgetPct}
            onChange={(e) => onUpdateNcBudget(Number(e.target.value) || 0)}
            className="ln-input w-20 text-center font-semibold font-mono-gh tabular-nums"
          />
        </label>
      </div>

      <div className="schedule-hero-card overflow-hidden">
        <div className="p-4 overflow-x-auto bg-[var(--surface)]">
          <table className="w-full border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left text-xs font-semibold text-[var(--muted)] pb-2.5">Day</th>
                <th className="text-center text-xs font-semibold text-[var(--muted)] pb-2.5">Forecast ADT</th>
                <th className="text-center text-xs font-semibold text-[var(--muted)] pb-2.5">Actual ADT</th>
                <th className="text-center text-xs font-semibold text-[var(--muted)] pb-2.5">IPTs</th>
                <th className="text-center text-xs font-semibold text-[var(--muted)] pb-2.5">IPLH Target</th>
                <th className="text-right text-xs font-semibold text-[var(--muted)] pb-2.5">Target C.</th>
                <th className="text-right text-xs font-semibold text-[var(--muted)] pb-2.5">FA%</th>
              </tr>
            </thead>
            <tbody>
              {state.dailyForecast.map((row, idx) => {
                const fa = calcForecastAccuracy(row.forecastAdt, row.actualAdt);
                return (
                  <tr key={row.day} className="border-b border-[var(--border-muted)]">
                    <td className="py-2 text-xs font-semibold text-[var(--fg)]">{row.day}</td>
                    <td className="p-1.5 text-center">
                      <input
                        type="number"
                        min={0}
                        step={5}
                        value={row.forecastAdt}
                        onChange={(e) => {
                          const forecastAdt = Number(e.target.value) || 0;
                          onUpdateForecastRow(idx, {
                            forecastAdt,
                            targetC: calcTargetC(forecastAdt, row.ipts, row.iplh),
                          });
                        }}
                        className="ln-input w-20 text-center font-mono-gh tabular-nums"
                      />
                    </td>
                    <td className="p-1.5 text-center">
                      <input
                        type="number"
                        min={0}
                        step={5}
                        placeholder="—"
                        value={row.actualAdt ?? ''}
                        onChange={(e) =>
                          onUpdateForecastRow(idx, {
                            actualAdt: e.target.value === '' ? null : Number(e.target.value),
                          })
                        }
                        className="ln-input w-20 text-center font-mono-gh tabular-nums"
                      />
                    </td>
                    <td className="p-1.5 text-center">
                      <input
                        type="number"
                        min={0.1}
                        step={0.05}
                        value={row.ipts}
                        onChange={(e) => {
                          const ipts = Number(e.target.value) || 0.1;
                          onUpdateForecastRow(idx, {
                            ipts,
                            targetC: calcTargetC(row.forecastAdt, ipts, row.iplh),
                          });
                        }}
                        className="ln-input w-20 text-center font-mono-gh tabular-nums"
                      />
                    </td>
                    <td className="p-1.5 text-center">
                      <input
                        type="number"
                        min={1}
                        step={0.1}
                        value={row.iplh}
                        onChange={(e) => {
                          const iplh = Number(e.target.value) || 1;
                          onUpdateForecastRow(idx, {
                            iplh,
                            targetC: calcTargetC(row.forecastAdt, row.ipts, iplh),
                          });
                        }}
                        className="ln-input w-20 text-center font-mono-gh tabular-nums"
                      />
                    </td>
                    <td className="py-2 text-right text-xs font-bold font-mono-gh tabular-nums text-[var(--fg)]">
                      {row.targetC.toFixed(1)}h
                    </td>
                    <td
                      className={`py-2 text-right text-xs font-bold font-mono-gh tabular-nums ${
                        fa === null
                          ? 'text-[var(--muted)]'
                          : fa >= 90
                            ? 'text-[var(--success-text)]'
                            : 'text-[var(--warning-text)]'
                      }`}
                    >
                      {fa === null ? '—' : `${fa.toFixed(1)}%`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
