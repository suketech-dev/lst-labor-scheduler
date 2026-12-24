import React, { useState } from 'react';
import { AlertTriangle, CalendarOff, Trash2, UserPlus } from 'lucide-react';
import {
  DAYS,
  ROLES,
  WEEKLY_CODES,
  evaluateWeeklyDay,
  evaluateWeeklyGuardrails,
} from '../domain/wfmEngine';
import type { AppState, Lang, Role, StaffMember, WeeklyShiftCode } from '../types/wfm';

interface WeeklyViewProps {
  state: AppState;
  lang: Lang;
  onUpdateStaffShift: (staffId: string, dayIdx: number, code: WeeklyShiftCode) => void;
  onUpdateStaffInfo: (staffId: string, patch: Partial<Pick<StaffMember, 'name' | 'role' | 'maxHrs'>>) => void;
  onAddStaff: () => void;
  onDeleteStaff: (staffId: string) => void;
  onToggleUnavailable: (staffId: string, dayIdx: number) => void;
}

const CODE_HOURS: Record<WeeklyShiftCode, number> = {
  OFF: 0,
  OPEN: 8,
  MID: 8,
  CLOSE: 8,
  PART: 5,
};

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  state,
  lang,
  onUpdateStaffShift,
  onUpdateStaffInfo,
  onAddStaff,
  onDeleteStaff,
  onToggleUnavailable,
}) => {
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');
  const [showLeave, setShowLeave] = useState(false);

  const dayStats = DAYS.map((_, d) => evaluateWeeklyDay(state, d));
  const guard = evaluateWeeklyGuardrails(state);
  const filteredStaff =
    roleFilter === 'ALL' ? state.weeklyStaff : state.weeklyStaff.filter((s) => s.role === roleFilter);

  const weeklyTarget = dayStats.reduce((a, d) => a + d.targetC, 0);
  const weeklyScheduled = dayStats.reduce((a, d) => a + d.scheduledHrs, 0);
  const weeklyVti = weeklyTarget > 0 ? ((weeklyScheduled - weeklyTarget) / weeklyTarget) * 100 : 0;

  return (
    <section role="tabpanel" className="space-y-4 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)]">
            {lang === 'th' ? 'ตารางกะรายสัปดาห์' : 'Weekly Roster'}
          </h1>
          <p className="text-xs text-[var(--muted)] tabular-nums mt-0.5">
            Target {weeklyTarget.toFixed(1)}h • Scheduled {weeklyScheduled.toFixed(1)}h • VTI{' '}
            {weeklyVti >= 0 ? '+' : ''}
            {weeklyVti.toFixed(1)}%
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by Role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'ALL' | Role)}
            className="ln-input text-xs font-medium"
          >
            <option value="ALL">All Roles ({state.weeklyStaff.length})</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setShowLeave((v) => !v)}
            className={`ln-btn text-xs ${showLeave ? 'ln-btn-primary' : 'ln-btn-secondary'}`}
          >
            <CalendarOff size={14} />
            <span>{lang === 'th' ? 'วันลา/ไม่สะดวก' : 'Leave Matrix'}</span>
          </button>
          <button type="button" onClick={onAddStaff} className="ln-btn ln-btn-primary text-xs">
            <UserPlus size={14} />
            <span>{lang === 'th' ? 'เพิ่มพนักงาน' : 'Add Staff'}</span>
          </button>
        </div>
      </div>

      {guard.issues.length > 0 && (
        <div className="rounded-xl p-3 bg-[var(--warning-bg)] border border-[var(--warning-border)] text-xs text-[var(--warning-text)] flex flex-wrap items-center gap-2">
          <AlertTriangle size={14} className="shrink-0" />
          <span className="font-semibold">Guardrails ({guard.issues.length}):</span>
          {guard.issues.slice(0, 4).map((iss) => (
            <span key={iss} className="px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--warning-border)]">
              {iss}
            </span>
          ))}
        </div>
      )}

      {/* Weekly Matrix Card */}
      <div className="schedule-hero-card overflow-hidden">
        <div className="p-4 overflow-x-auto bg-[var(--surface)]">
          <table className="w-full border-collapse min-w-[920px]">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left text-xs font-semibold text-[var(--muted)] pb-2.5 pr-2.5 min-w-[164px] sm:min-w-[196px]">
                  {lang === 'th' ? 'พนักงาน / ตำแหน่ง / สูงสุด' : 'Staff / Role / Max Hrs'}
                </th>
                {dayStats.map((ds) => (
                  <th key={ds.day} className="text-center text-xs font-semibold text-[var(--fg)] pb-2.5 px-1">
                    <div>{ds.day}</div>
                    <div className="text-[11px] font-normal text-[var(--muted)] tabular-nums">
                      {ds.scheduledHrs}h / {ds.targetC}h
                    </div>
                  </th>
                ))}
                <th className="text-right text-xs font-semibold text-[var(--muted)] pb-2.5 pl-3">Total</th>
                <th className="text-center text-xs font-semibold text-[var(--muted)] pb-2.5 pl-2 w-[48px]">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((st) => {
                const totalHrs = st.shifts.reduce((a, code) => a + (CODE_HOURS[code] ?? 0), 0);
                const over = totalHrs > st.maxHrs;
                return (
                  <tr key={st.id} className="border-b border-[var(--border-muted)] align-middle">
                    <td className="py-2.5 pr-3">
                      <div className="space-y-1.5 min-w-[156px] sm:min-w-[188px]">
                        <input
                          type="text"
                          aria-label={`${st.name} name`}
                          value={st.name}
                          onChange={(e) => onUpdateStaffInfo(st.id, { name: e.target.value })}
                          placeholder={lang === 'th' ? 'ชื่อพนักงาน' : 'Staff name'}
                          className="ln-input w-full text-xs font-semibold text-[var(--fg)] !px-2"
                        />
                        <div className="flex items-center gap-1.5">
                          <select
                            aria-label={`${st.name} role`}
                            value={st.role}
                            onChange={(e) => onUpdateStaffInfo(st.id, { role: e.target.value as Role })}
                            className="ln-input flex-1 min-w-[74px] text-[11px] font-medium !px-1.5"
                          >
                            {ROLES.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                          <label className="flex items-center gap-1 text-[11px] text-[var(--muted)] shrink-0">
                            <span>max</span>
                            <input
                              type="number"
                              aria-label={`${st.name} max hours`}
                              min={4}
                              max={72}
                              step={1}
                              value={st.maxHrs}
                              onChange={(e) => {
                                const v = Number(e.target.value);
                                if (Number.isFinite(v)) {
                                  onUpdateStaffInfo(st.id, { maxHrs: Math.max(4, Math.min(72, v)) });
                                }
                              }}
                              className="ln-input w-[50px] text-center text-[11px] font-semibold tabular-nums !px-1"
                            />
                            <span>h</span>
                          </label>
                        </div>
                      </div>
                    </td>
                    {DAYS.map((day, dIdx) => {
                      const code = st.shifts[dIdx] ?? 'OFF';
                      const unavail = st.unavailable?.[dIdx];
                      const conflict = unavail && code !== 'OFF';
                      return (
                        <td key={day} className="p-1 text-center">
                          <select
                            aria-label={`${st.name} ${day}`}
                            value={code}
                            onChange={(e) =>
                              onUpdateStaffShift(st.id, dIdx, e.target.value as WeeklyShiftCode)
                            }
                            className={`ln-input min-w-[104px] w-full !px-1.5 text-center text-xs font-semibold ${
                              conflict
                                ? 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                                : code === 'OPEN'
                                  ? 'gantt-open'
                                  : code === 'MID'
                                    ? 'gantt-mid'
                                    : code === 'CLOSE'
                                      ? 'gantt-close'
                                      : ''
                            }`}
                          >
                            {WEEKLY_CODES.map((wc) => (
                              <option key={wc} value={wc}>
                                {wc}
                              </option>
                            ))}
                          </select>
                        </td>
                      );
                    })}
                    <td
                      className={`py-2.5 pl-3 text-right text-xs font-bold tabular-nums whitespace-nowrap ${
                        over ? 'text-[var(--danger-text)]' : 'text-[var(--fg)]'
                      }`}
                    >
                      {totalHrs}h
                    </td>
                    <td className="py-2.5 pl-2 text-center">
                      <button
                        type="button"
                        onClick={() => onDeleteStaff(st.id)}
                        disabled={state.weeklyStaff.length <= 1}
                        aria-label={`Delete ${st.name}`}
                        title={lang === 'th' ? 'ลบพนักงาน' : 'Remove staff'}
                        className="gh-icon-btn text-[var(--muted)] hover:text-[var(--danger-text)] disabled:opacity-40"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Optional Leave / Unavailable Matrix */}
      {showLeave && (
        <div className="ln-card p-4 overflow-x-auto">
          <h3 className="text-sm font-semibold text-[var(--fg)] mb-3">
            {lang === 'th' ? 'กำหนดวันไม่สะดวก / วันลา (คลิกเพื่อสลับ)' : 'Staff Unavailable / Leave Matrix'}
          </h3>
          <table className="w-full border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left text-xs text-[var(--muted)] pb-2">Staff</th>
                {DAYS.map((d) => (
                  <th key={d} className="text-center text-xs text-[var(--muted)] pb-2">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {state.weeklyStaff.map((st) => (
                <tr key={st.id} className="border-b border-[var(--border-muted)]">
                  <td className="py-2 text-xs font-medium text-[var(--fg)]">{st.name}</td>
                  {DAYS.map((d, dIdx) => {
                    const isOff = Boolean(st.unavailable?.[dIdx]);
                    return (
                      <td key={d} className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleUnavailable(st.id, dIdx)}
                          className={`ln-btn text-[11px] px-2.5 ${
                            isOff
                              ? 'bg-[var(--danger-bg)] text-[var(--danger-text)] border border-[var(--danger-border)]'
                              : 'ln-btn-secondary'
                          }`}
                        >
                          {isOff ? 'Leave' : 'Avail'}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
