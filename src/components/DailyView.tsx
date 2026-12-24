import React from 'react';
import { AlertTriangle, Lock, Plus, Sparkles, Trash2, Unlock, X } from 'lucide-react';
import {
  DAYS,
  ROLES,
  SHIFT_TYPES,
  SLOT_SIZE,
  fmtTime,
  getOrderedShifts,
  isInNc,
  shiftPaidHours,
} from '../domain/wfmEngine';
import type { AppState, Lang, Role, ScheduleEvaluation, Shift, ShiftType } from '../types/wfm';

interface DailyViewProps {
  state: AppState;
  evaluation: ScheduleEvaluation;
  lang: Lang;
  onSelectDay: (dayIdx: number) => void;
  onChangeDriver: (field: 'adt' | 'ipts' | 'iplh' | 'targetC', value: number) => void;
  onAutoBalance: () => void;
  onOpenOptimize: () => void;
  onAddShift: () => void;
  onUpdateShift: (id: string, patch: Partial<Shift>) => void;
  onDeleteShift: (id: string) => void;
  onAddNcBlock: (id: string) => void;
  onRemoveNcBlock: (id: string, ncIdx: number) => void;
}

function buildTimeOptions(min: number, max: number): number[] {
  const out: number[] = [];
  for (let t = min; t <= max; t += SLOT_SIZE) out.push(t);
  return out;
}

export const DailyView: React.FC<DailyViewProps> = ({
  state,
  evaluation,
  lang,
  onSelectDay,
  onChangeDriver,
  onAutoBalance,
  onOpenOptimize,
  onAddShift,
  onUpdateShift,
  onDeleteShift,
  onAddNcBlock,
  onRemoveNcBlock,
}) => {
  const orderedShifts = getOrderedShifts(state.shifts);
  const { config: c, wfm } = state;

  const badgeClass = (status: 'green' | 'amber' | 'red') =>
    status === 'green'
      ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
      : status === 'red'
        ? 'bg-[var(--danger-bg)] text-[var(--danger-text)]'
        : 'bg-[var(--warning-bg)] text-[var(--warning-text)]';

  const shiftDotClass = (type: ShiftType) =>
    type === 'OPEN'
      ? 'bg-[var(--success)]'
      : type === 'MID'
        ? 'bg-[var(--warning)]'
        : 'bg-[var(--indigo)]';

  return (
    <section role="tabpanel" className="space-y-5">
      {/* Row 1: Calm Title + Day Switcher + Monochrome Primary CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)] leading-tight">
              {lang === 'th' ? `ตารางกะวันนี้ • ${DAYS[state.activeDay]}` : `Today's Schedule • ${DAYS[state.activeDay]}`}
            </h1>
            <div className="text-xs text-[var(--muted)] tabular-nums mt-0.5">
              {c.name} • {fmtTime(c.opStart)}–{fmtTime(c.opEnd)}
            </div>
          </div>
          <div className="ln-seg" role="group" aria-label="Select Day">
            {DAYS.map((d, idx) => (
              <button
                key={d}
                type="button"
                onClick={() => onSelectDay(idx)}
                className={`ln-seg-btn ${state.activeDay === idx ? 'active' : ''}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onAutoBalance} className="ln-btn ln-btn-secondary">
            {lang === 'th' ? 'บาลานซ์ VTI%' : 'Auto-Balance'}
          </button>
          <button type="button" onClick={onOpenOptimize} className="ln-btn ln-btn-primary">
            <Sparkles size={14} />
            <span>{lang === 'th' ? 'จัดกะอัตโนมัติ' : 'Smart Optimize'}</span>
          </button>
        </div>
      </div>

      {/* HERO CENTERPIECE: Elevated 30-Min Shift Schedule & Coverage Grid */}
      <div className="schedule-hero-card overflow-hidden">
        <div className="ln-box-header flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--fg)]">
              {lang === 'th' ? 'ตารางกะและชั่วโมงยืนหน้าร้าน (ทุก 30 นาที)' : 'Shift Schedule & 30-Min Coverage'}
            </h2>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--warning-bg)] text-[var(--warning-text)] border border-[var(--warning-border)] tabular-nums">
              Peak {fmtTime(c.peakStart)}–{fmtTime(c.peakEnd)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] gantt-open inline-block" />OPEN
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] gantt-mid inline-block" />MID
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] gantt-close inline-block" />CLOSE
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] border border-[var(--warning-border)] bg-[var(--warning-bg)] inline-block" />NC
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] border border-dashed border-[var(--teal)] inline-block" />BRK
            </span>
          </div>
        </div>

        {/* Inline Validation Alert (Attached directly to Schedule Hero) */}
        {evaluation.violations.length > 0 && (
          <div className="px-4 pt-3">
            <div className="rounded-lg px-3 py-2 bg-[var(--danger-bg)] border border-[var(--danger-border)] flex flex-wrap items-center gap-2 text-xs text-[var(--danger-text)]">
              <AlertTriangle size={14} className="shrink-0" />
              <span className="font-semibold">Attention:</span>
              {evaluation.violations.map((v) => (
                <span
                  key={v}
                  className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--danger-border)] font-medium"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Spacious Gantt Timeline */}
        <div className="p-4 sm:p-5 overflow-x-auto bg-[var(--surface)]">
          <table className="w-full border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="text-left text-[11px] font-medium text-[var(--muted)] pb-2 pr-3 w-32">
                  Staff
                </th>
                {evaluation.slots.map((sl) => (
                  <th
                    key={sl.t}
                    className={`text-center text-[11px] font-medium pb-2 tabular-nums ${
                      sl.isPeak
                        ? 'bg-[var(--warning-bg)] text-[var(--warning-text)] font-semibold'
                        : 'text-[var(--muted)]'
                    }`}
                  >
                    {sl.t % 60 === 0 ? String(Math.floor(sl.t / 60)).padStart(2, '0') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orderedShifts.map((s) => (
                <tr key={s.id}>
                  <td className="pr-3 py-1 text-xs font-semibold text-[var(--fg)] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${shiftDotClass(s.type)}`} />
                      <span>{s.type}</span>
                      <span className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[11px] font-medium text-[var(--muted)]">
                        {s.role}
                      </span>
                    </span>
                  </td>
                  {evaluation.slots.map((sl) => {
                    if (sl.t < s.start || sl.t >= s.end) {
                      return (
                        <td key={sl.t} className="p-0.5">
                          <div className="gantt-pill gantt-empty-slot" />
                        </td>
                      );
                    }
                    const onBrk = s.breakStart !== null && sl.t >= s.breakStart && sl.t < s.breakStart + 60;
                    const onNc = isInNc(s, sl.t);
                    if (onBrk) {
                      return (
                        <td key={sl.t} className="p-0.5">
                          <div
                            className={`gantt-pill border border-dashed ${
                              sl.isPeak
                                ? 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                                : 'border-[var(--teal)] bg-[var(--surface)] text-[var(--teal)]'
                            }`}
                          >
                            BRK
                          </div>
                        </td>
                      );
                    }
                    if (onNc) {
                      return (
                        <td key={sl.t} className="p-0.5">
                          <div
                            className={`gantt-pill border ${
                              sl.isPeak
                                ? 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                                : 'border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning-text)]'
                            }`}
                          >
                            NC
                          </div>
                        </td>
                      );
                    }
                    const cls =
                      s.type === 'OPEN' ? 'gantt-open' : s.type === 'MID' ? 'gantt-mid' : 'gantt-close';
                    return (
                      <td key={sl.t} className="p-0.5">
                        <div className={`gantt-pill ${cls}`}>FLR</div>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="border-t border-[var(--border)]">
                <td className="pr-3 pt-2 text-[11px] font-medium text-[var(--muted)]">Floor Count</td>
                {evaluation.slots.map((sl) => (
                  <td
                    key={sl.t}
                    className={`pt-2 text-center text-[11px] font-semibold tabular-nums ${
                      sl.underMin
                        ? 'bg-[var(--danger-bg)] text-[var(--danger-text)] rounded'
                        : sl.isPeak
                          ? 'bg-[var(--warning-bg)] text-[var(--warning-text)]'
                          : 'text-[var(--fg-2)]'
                    }`}
                  >
                    {sl.floor}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Quiet Notion-Style WFM Property Footer Strip */}
        <div className="px-4 sm:px-5 py-3 border-t border-[var(--border)] bg-[var(--surface-sidebar)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
              ADT
              <input
                type="number"
                min={0}
                step={5}
                value={wfm.adt}
                onChange={(e) => onChangeDriver('adt', Number(e.target.value) || 0)}
                className="ln-input w-[72px] text-center font-semibold font-mono-gh tabular-nums"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
              IPTs
              <input
                type="number"
                min={0.1}
                step={0.05}
                value={wfm.ipts}
                onChange={(e) => onChangeDriver('ipts', Number(e.target.value) || 0.1)}
                className="ln-input w-[72px] text-center font-semibold font-mono-gh tabular-nums"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
              IPLH
              <input
                type="number"
                min={1}
                step={0.1}
                value={wfm.iplh}
                onChange={(e) => onChangeDriver('iplh', Number(e.target.value) || 1)}
                className="ln-input w-[72px] text-center font-semibold font-mono-gh tabular-nums"
              />
            </label>
            <span className="hidden sm:inline-block w-px h-4 bg-[var(--border)]" />
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg)]">
              Target C.
              <input
                type="number"
                min={0}
                step={0.5}
                value={wfm.targetC}
                onChange={(e) => onChangeDriver('targetC', Number(e.target.value) || 0)}
                className="ln-input w-[72px] text-center font-bold font-mono-gh tabular-nums border-[var(--border-strong)]"
              />
            </label>
          </div>
          <div className="hidden xl:block text-[11px] font-mono-gh text-[var(--muted)] tabular-nums">
            Target C. = round₀.₅(ADT × IPTs ÷ IPLH)
          </div>
        </div>
      </div>

      {/* Quiet Supporting 5-KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        <div className="ln-card p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-[var(--muted)]">Target C.</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-bg)] text-[var(--accent-text)]">
              Ideal
            </span>
          </div>
          <div className="text-xl font-bold text-[var(--fg)] tabular-nums mt-1">
            {evaluation.targetC.toFixed(1)}h
          </div>
          <div className="text-[11px] text-[var(--muted)] tabular-nums mt-0.5">
            ADT {wfm.adt} • IPTs {wfm.ipts}
          </div>
        </div>

        <div className="ln-card p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-[var(--muted)]">Floor Hours</span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--indigo-bg)] text-[var(--indigo)]">
              {state.shifts.length} shifts
            </span>
          </div>
          <div className="text-xl font-bold text-[var(--fg)] tabular-nums mt-1">
            {evaluation.floorHrs.toFixed(1)}h
          </div>
          <div className="text-[11px] text-[var(--muted)] tabular-nums mt-0.5">
            Total Paid {evaluation.totalPaidHrs.toFixed(1)}h
          </div>
        </div>

        <div className="ln-card p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-[var(--muted)]">Actual IPLH</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeClass(evaluation.iplhStatus)}`}>
              {evaluation.iplhStatus === 'green' ? 'On Pace' : 'Below'}
            </span>
          </div>
          <div className="text-xl font-bold text-[var(--fg)] tabular-nums mt-1">
            {evaluation.actualIplh.toFixed(2)}
          </div>
          <div className="text-[11px] text-[var(--muted)] tabular-nums mt-0.5">
            Target ≥ {wfm.iplh}
          </div>
        </div>

        <div className="ln-card p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-[var(--muted)]">NC% Share</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeClass(evaluation.ncStatus)}`}>
              {evaluation.ncStatus === 'green' ? 'OK' : 'High'}
            </span>
          </div>
          <div className="text-xl font-bold text-[var(--fg)] tabular-nums mt-1">
            {evaluation.ncPct.toFixed(1)}%
          </div>
          <div className="text-[11px] text-[var(--muted)] tabular-nums mt-0.5">
            Budget ≤ {c.ncBudgetPct.toFixed(1)}%
          </div>
          <div className="h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden mt-1.5">
            <div
              className="h-full rounded-full bg-[var(--success)]"
              style={{ width: `${Math.min(100, (evaluation.ncPct / Math.max(1, c.ncBudgetPct)) * 100)}%` }}
            />
          </div>
        </div>

        <div className="ln-card p-3">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-[var(--muted)]">VTI%</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeClass(evaluation.vtiStatus)}`}>
              {evaluation.vtiStatus === 'green'
                ? 'On Target'
                : evaluation.vtiPct < 0
                  ? 'Short'
                  : 'Over'}
            </span>
          </div>
          <div className="text-xl font-bold text-[var(--fg)] tabular-nums mt-1">
            {evaluation.vtiPct >= 0 ? '+' : ''}
            {evaluation.vtiPct.toFixed(1)}%
          </div>
          <div className="text-[11px] text-[var(--muted)] tabular-nums mt-0.5">
            {(evaluation.floorHrs - evaluation.targetC) >= 0 ? '+' : ''}
            {(evaluation.floorHrs - evaluation.targetC).toFixed(1)}h vs Target
          </div>
        </div>
      </div>

      {/* Daily Shift Cards (OPEN -> MID -> CLOSE) */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[var(--fg)]">
            {lang === 'th' ? 'รายการกะประจำวัน (OPEN → MID → CLOSE)' : 'Daily Shifts (OPEN → MID → CLOSE)'}
          </h2>
          <button type="button" onClick={onAddShift} className="ln-btn ln-btn-secondary text-xs">
            <Plus size={14} />
            <span>{lang === 'th' ? 'เพิ่มกะ' : 'Add Shift'}</span>
          </button>
        </div>

        {orderedShifts.length === 0 ? (
          <div className="ln-card p-8 text-center space-y-3">
            <p className="text-sm font-medium text-[var(--muted)]">
              {lang === 'th' ? 'ยังไม่มีกะงานสำหรับวันนี้' : 'No shifts scheduled for this day yet.'}
            </p>
            <button type="button" onClick={onAddShift} className="ln-btn ln-btn-primary">
              <Plus size={14} />
              <span>{lang === 'th' ? 'สร้างกะแรก' : 'Create First Shift'}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {orderedShifts.map((s) => {
              const paid = shiftPaidHours(s);
              return (
                <article
                  key={s.id}
                  className={`ln-card overflow-hidden ${s.locked ? 'ring-1 ring-[var(--fg)]' : ''}`}
                >
                  <div className="px-3.5 py-2.5 bg-[var(--surface-sidebar)] border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${shiftDotClass(s.type)}`} />
                      <select
                        aria-label="Shift Type"
                        value={s.type}
                        onChange={(e) => onUpdateShift(s.id, { type: e.target.value as ShiftType })}
                        className="ln-input font-semibold text-xs py-1"
                      >
                        {SHIFT_TYPES.map((tp) => (
                          <option key={tp} value={tp}>
                            {tp}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Role"
                        value={s.role}
                        onChange={(e) => onUpdateShift(s.id, { role: e.target.value as Role })}
                        className="ln-input font-semibold text-xs py-1"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <span className="gh-counter font-mono-gh tabular-nums">{paid.toFixed(1)}h</span>
                      {s.aiAssigned && (
                        <span className="px-1.5 py-0.5 rounded bg-[var(--accent-bg)] text-[var(--accent-text)] text-[11px] font-semibold">
                          AI
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-pressed={Boolean(s.locked)}
                        onClick={() => onUpdateShift(s.id, { locked: !s.locked })}
                        className={`ln-btn text-xs px-2.5 ${
                          s.locked ? 'ln-btn-primary' : 'ln-btn-secondary'
                        }`}
                      >
                        {s.locked ? <Lock size={12} /> : <Unlock size={12} />}
                        <span>{s.locked ? 'Locked' : 'Lock'}</span>
                      </button>
                      <button
                        type="button"
                        aria-label="Delete Shift"
                        onClick={() => onDeleteShift(s.id)}
                        className="ln-btn ln-btn-secondary px-2 text-[var(--danger-text)] hover:bg-[var(--danger-bg)]"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 space-y-2.5 bg-[var(--surface)]">
                    <div className="grid grid-cols-3 gap-2">
                      <label className="text-[11px] font-medium text-[var(--muted)]">
                        Start
                        <select
                          value={s.start}
                          onChange={(e) => onUpdateShift(s.id, { start: Number(e.target.value) })}
                          className="ln-input w-full mt-1 font-mono-gh tabular-nums"
                        >
                          {buildTimeOptions(c.workStart, c.workEnd - SLOT_SIZE).map((t) => (
                            <option key={t} value={t}>
                              {fmtTime(t)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-[11px] font-medium text-[var(--muted)]">
                        End
                        <select
                          value={s.end}
                          onChange={(e) => onUpdateShift(s.id, { end: Number(e.target.value) })}
                          className="ln-input w-full mt-1 font-mono-gh tabular-nums"
                        >
                          {buildTimeOptions(c.workStart + SLOT_SIZE, c.workEnd).map((t) => (
                            <option key={t} value={t}>
                              {fmtTime(t)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-[11px] font-medium text-[var(--muted)]">
                        Break (1h)
                        <select
                          value={s.breakStart === null ? 'none' : s.breakStart}
                          onChange={(e) =>
                            onUpdateShift(s.id, {
                              breakStart: e.target.value === 'none' ? null : Number(e.target.value),
                            })
                          }
                          className="ln-input w-full mt-1 font-mono-gh tabular-nums"
                        >
                          <option value="none">None</option>
                          {buildTimeOptions(s.start, Math.max(s.start, s.end - 60)).map((t) => (
                            <option key={t} value={t}>
                              {fmtTime(t)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border)]">
                      {s.ncBlocks.length === 0 ? (
                        <span className="text-[11px] text-[var(--muted)]">No NC blocks</span>
                      ) : (
                        s.ncBlocks.map((b, nIdx) => (
                          <span
                            key={`${b.start}-${b.end}-${nIdx}`}
                            className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-md bg-[var(--warning-bg)] text-[var(--warning-text)] border border-[var(--warning-border)] text-[11px] font-medium tabular-nums"
                          >
                            {b.label} {fmtTime(b.start)}–{fmtTime(b.end)}
                            <button
                              type="button"
                              aria-label="Remove NC block"
                              onClick={() => onRemoveNcBlock(s.id, nIdx)}
                              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] lg:min-h-[24px] lg:min-w-[24px] -my-2 -mr-1 rounded-md text-[var(--danger-text)] hover:opacity-75"
                            >
                              <X size={11} />
                            </button>
                          </span>
                        ))
                      )}
                      <button
                        type="button"
                        onClick={() => onAddNcBlock(s.id)}
                        className="ln-btn ln-btn-secondary ml-auto text-xs px-3"
                      >
                        + Add NC
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
