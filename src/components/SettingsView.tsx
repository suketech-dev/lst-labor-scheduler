import React, { useState } from 'react';
import { FolderOpen, RotateCcw, Save, Trash2 } from 'lucide-react';
import { APP_VERSION, fmtTime } from '../domain/wfmEngine';
import type { AppState, Lang, StoreConfig } from '../types/wfm';

interface SettingsViewProps {
  state: AppState;
  lang: Lang;
  onSetLang: (lang: Lang) => void;
  onUpdateConfig: (patch: Partial<StoreConfig>) => void;
  onSaveScenario: (name: string) => void;
  onLoadScenario: (idx: number) => void;
  onDeleteScenario: (idx: number) => void;
  onRequestReset: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  state,
  lang,
  onSetLang,
  onUpdateConfig,
  onSaveScenario,
  onLoadScenario,
  onDeleteScenario,
  onRequestReset,
}) => {
  const [scenarioName, setScenarioName] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = scenarioName.trim();
    if (!trimmed) return;
    onSaveScenario(trimmed);
    setScenarioName('');
  };

  return (
    <section role="tabpanel" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)]">
            {lang === 'th' ? 'ตั้งค่าร้าน & จัดการสถานการณ์จำลอง' : 'Store Configuration & Scenarios'}
          </h1>
          <p className="text-[12.5px] text-[var(--muted)] mt-0.5">
            {lang === 'th'
              ? `เวอร์ชันระบบ v${APP_VERSION} • Vite + React + TypeScript + Compiled Tailwind`
              : `System v${APP_VERSION} • Vite + React + TypeScript + Compiled Tailwind CSS`}
          </p>
        </div>
        <button type="button" onClick={onRequestReset} className="ln-btn ln-btn-danger">
          <RotateCcw size={14} />
          <span>{lang === 'th' ? 'รีเซ็ตค่าเริ่มต้น' : 'Reset Defaults'}</span>
        </button>
      </div>

      {/* Store Parameters Card */}
      <div className="ln-card p-4 space-y-4">
        <h2 className="text-[14px] font-semibold text-[var(--fg)]">
          {lang === 'th' ? 'พารามิเตอร์ร้านและเกณฑ์ WFM' : 'Store Parameters & WFM Guardrails'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <label className="space-y-1">
            <span className="text-[12px] text-[var(--muted)] font-medium">
              {lang === 'th' ? 'ชื่อสาขา' : 'Store Name'}
            </span>
            <input
              type="text"
              value={state.config.name}
              onChange={(e) => onUpdateConfig({ name: e.target.value })}
              className="ln-input w-full"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[12px] text-[var(--muted)] font-medium">
              {lang === 'th' ? 'อัตรากำลังคน (Manpower)' : 'Store Manpower'}
            </span>
            <input
              type="number"
              min={2}
              max={30}
              value={state.config.manpower}
              onChange={(e) => onUpdateConfig({ manpower: Math.max(2, Number(e.target.value) || 2) })}
              className="ln-input w-full tabular-nums"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[12px] text-[var(--muted)] font-medium">
              {lang === 'th' ? 'ขั้นต่ำหน้าฟลอร์ (Min Floor)' : 'Min Floor Staff'}
            </span>
            <input
              type="number"
              min={1}
              max={10}
              value={state.config.minFloor}
              onChange={(e) => onUpdateConfig({ minFloor: Math.max(1, Number(e.target.value) || 1) })}
              className="ln-input w-full tabular-nums"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[12px] text-[var(--muted)] font-medium">
              {lang === 'th' ? 'เป้าหมาย VTI% (± Tolerance)' : 'VTI% Tolerance (±%)'}
            </span>
            <input
              type="number"
              min={0.5}
              max={15}
              step={0.5}
              value={state.config.vtiTolerance}
              onChange={(e) =>
                onUpdateConfig({ vtiTolerance: Math.max(0.5, Number(e.target.value) || 2) })
              }
              className="ln-input w-full tabular-nums"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[12px] text-[var(--muted)] font-medium">
              {lang === 'th' ? 'เพดานงบ NC% Budget' : 'NC% Budget Cap'}
            </span>
            <input
              type="number"
              min={0}
              max={30}
              step={0.5}
              value={state.config.ncBudgetPct}
              onChange={(e) =>
                onUpdateConfig({ ncBudgetPct: Math.max(0, Number(e.target.value) || 0) })
              }
              className="ln-input w-full tabular-nums"
            />
          </label>

          <div className="space-y-1">
            <span className="text-[12px] text-[var(--muted)] font-medium">
              {lang === 'th' ? 'เวลาเปิดร้าน / Peak Window' : 'Operating & Peak Window'}
            </span>
            <div className="ln-input flex items-center justify-between text-xs text-[var(--muted)] tabular-nums">
              <span>
                {fmtTime(state.config.opStart)}–{fmtTime(state.config.opEnd)}
              </span>
              <span>
                Peak {fmtTime(state.config.peakStart)}–{fmtTime(state.config.peakEnd)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
          <div>
            <div className="text-[13px] font-medium text-[var(--fg)]">
              {lang === 'th' ? 'ภาษาที่แสดงผล (Language)' : 'Display Language'}
            </div>
            <div className="text-[11px] text-[var(--muted)]">
              {lang === 'th' ? 'สลับภาษาได้สะดวกบนทั้งมือถือและเดสก์ท็อป' : 'Switch between English and Thai on mobile or desktop'}
            </div>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[var(--surface-2)] border border-[var(--border)]">
            <button
              type="button"
              onClick={() => onSetLang('en')}
              className={`ln-seg-btn px-3 text-xs font-semibold ${lang === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onSetLang('th')}
              className={`ln-seg-btn px-3 text-xs font-semibold ${lang === 'th' ? 'active' : ''}`}
            >
              TH
            </button>
          </div>
        </div>
      </div>

      {/* Scenario Snapshots Card */}
      <div className="ln-card p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-semibold text-[var(--fg)]">
              {lang === 'th' ? 'บันทึกสถานการณ์จำลอง (Scenarios)' : 'Saved Schedule Scenarios'}
            </h2>
            <p className="text-[12px] text-[var(--muted)]">
              {lang === 'th'
                ? 'เก็บแผนกะและพารามิเตอร์ไว้เปรียบเทียบหรือเรียกคืนภายหลัง'
                : 'Snapshot current shifts and WFM drivers to compare or restore later'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            placeholder={
              lang === 'th' ? 'เช่น แผนวันหยุดยาว หรือ กะหน้าฝน...' : 'e.g. Weekend Promo Plan...'
            }
            className="ln-input flex-1 min-w-[200px]"
          />
          <button type="submit" className="ln-btn ln-btn-primary">
            <Save size={14} />
            <span>{lang === 'th' ? 'บันทึกแผน' : 'Save Snapshot'}</span>
          </button>
        </form>

        {state.scenarios.length === 0 ? (
          <div className="border border-dashed border-[var(--border)] rounded-[10px] p-5 text-center text-xs text-[var(--muted)]">
            {lang === 'th'
              ? 'ยังไม่มีสถานการณ์ที่บันทึกไว้ พิมพ์ชื่อแผนด้านบนแล้วกดบันทึกเพื่อสร้างรายการแรก'
              : 'No saved scenarios yet. Enter a name above and save your first snapshot.'}
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-[10px] overflow-hidden">
            {state.scenarios.map((sc, idx) => (
              <div
                key={`${sc.name}-${sc.savedAt}`}
                className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-[var(--surface)]"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[var(--fg)] truncate">{sc.name}</div>
                  <div className="text-[11px] text-[var(--muted)] tabular-nums">
                    {new Date(sc.savedAt).toLocaleString()} • {sc.shifts.length} shifts • Target C.{' '}
                    {sc.wfm.targetC}h
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onLoadScenario(idx)}
                    className="ln-btn ln-btn-secondary text-xs"
                  >
                    <FolderOpen size={13} />
                    <span>{lang === 'th' ? 'โหลด' : 'Load'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteScenario(idx)}
                    aria-label={`Delete ${sc.name}`}
                    className="ln-btn ln-btn-danger text-xs px-2.5"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
