import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { DailyView } from './components/DailyView';
import { DashboardView } from './components/DashboardView';
import { ForecastView } from './components/ForecastView';
import { CloudSyncModal, ConfirmModal, SmartOptimizeModal } from './components/Modals';
import { SettingsView } from './components/SettingsView';
import { TopNav } from './components/TopNav';
import { WeeklyView } from './components/WeeklyView';
import {
  autoBalanceShifts,
  calcTargetC,
  createDefaultState,
  evaluateKpiHealth,
  evaluateSchedule,
  evaluateWeeklyGuardrails,
  exportScheduleCSV,
  getOrderedShifts,
} from './domain/wfmEngine';
import {
  type CloudSyncConfig,
  pullCloudState,
  pushCloudState,
  requestOptimizeOptions,
} from './services/api';
import type {
  AppState,
  DailyForecastRow,
  Lang,
  OptimizeOption,
  Shift,
  StaffMember,
  StoreConfig,
  TabId,
  ThemeMode,
  WeeklyShiftCode,
} from './types/wfm';

const STORAGE_KEY = 'lst_scheduler_state_v6';
const LEGACY_KEYS = ['lst_scheduler_state_v5', 'lst_scheduler_state_v4'];
const THEME_KEY = 'lst_theme_mode';
const SYNC_CFG_KEY = 'lst_sync_cfg_v6';

function loadInitialState(): AppState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ??
      LEGACY_KEYS.map((k) => localStorage.getItem(k)).find(Boolean);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      const base = createDefaultState();
      if (parsed && Array.isArray(parsed.shifts) && parsed.config && parsed.wfm) {
        return {
          ...base,
          ...parsed,
          config: { ...base.config, ...parsed.config },
          wfm: { ...base.wfm, ...parsed.wfm },
          shifts: getOrderedShifts(parsed.shifts),
        };
      }
    }
  } catch {
    // Fallback to defaults
  }
  return createDefaultState();
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

function loadInitialSyncConfig(): CloudSyncConfig {
  try {
    const raw = localStorage.getItem(SYNC_CFG_KEY);
    if (raw) return JSON.parse(raw) as CloudSyncConfig;
  } catch {
    // Ignore
  }
  return { storeId: 'little-walk-rattanathibet', secret: '', autoSync: false };
}

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [past, setPast] = useState<AppState[]>([]);
  const [future, setFuture] = useState<AppState[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>('daily');
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [toast, setToast] = useState<string | null>(null);

  // Modals
  const [optimizeOpen, setOptimizeOpen] = useState(false);
  const [optimizeLoading, setOptimizeLoading] = useState(false);
  const [optimizeEngine, setOptimizeEngine] = useState('');
  const [optimizeOptions, setOptimizeOptions] = useState<OptimizeOption[]>([]);

  const [syncOpen, setSyncOpen] = useState(false);
  const [syncConfig, setSyncConfig] = useState<CloudSyncConfig>(loadInitialSyncConfig);
  const [syncStatus, setSyncStatus] = useState<'local' | 'synced' | 'error'>('local');
  const [syncBusy, setSyncBusy] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const appShellRef = useRef<HTMLDivElement | null>(null);
  const anyModalOpen = optimizeOpen || syncOpen || resetConfirmOpen;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Apply theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  // Persist state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore
    }
  }, [state]);

  // Persist sync config
  useEffect(() => {
    try {
      localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(syncConfig));
    } catch {
      // Ignore
    }
  }, [syncConfig]);

  // Lock background with inert + aria-hidden when modal is open
  useEffect(() => {
    const el = appShellRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (!el) return;
    el.inert = anyModalOpen;
    if (anyModalOpen) {
      el.setAttribute('aria-hidden', 'true');
    } else {
      el.removeAttribute('aria-hidden');
    }
  }, [anyModalOpen]);

  // Online / Offline listeners
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const commitState = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      setPast((p) => [...p.slice(-24), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  const handleUndo = useCallback(() => {
    setPast((p) => {
      if (p.length === 0) return p;
      const previous = p[p.length - 1];
      setState((current) => {
        setFuture((f) => [current, ...f.slice(0, 24)]);
        return previous;
      });
      return p.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setState((current) => {
        setPast((p) => [...p.slice(-24), current]);
        return next;
      });
      return f.slice(1);
    });
  }, []);

  // Keyboard shortcuts for Undo / Redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  // Derived WFM evaluations
  const evaluation = useMemo(() => evaluateSchedule(state), [state]);
  const kpiHealth = useMemo(() => evaluateKpiHealth(state), [state]);
  const weeklyGuardrails = useMemo(() => evaluateWeeklyGuardrails(state), [state]);

  // Daily handlers
  const handleSelectDay = useCallback(
    (dayIdx: number) => {
      commitState((prev) => {
        const row = prev.dailyForecast[dayIdx];
        if (!row) return { ...prev, activeDay: dayIdx };
        return {
          ...prev,
          activeDay: dayIdx,
          wfm: {
            adt: row.forecastAdt,
            ipts: row.ipts,
            iplh: row.iplh,
            targetC: row.targetC,
          },
        };
      });
    },
    [commitState]
  );

  const handleChangeDriver = useCallback(
    (field: 'adt' | 'ipts' | 'iplh' | 'targetC', value: number) => {
      commitState((prev) => {
        const wfm = { ...prev.wfm, [field]: value };
        if (field !== 'targetC') {
          wfm.targetC = calcTargetC(wfm.adt, wfm.ipts, wfm.iplh);
        }
        const dailyForecast = prev.dailyForecast.map((row, idx) =>
          idx === prev.activeDay
            ? {
                ...row,
                forecastAdt: wfm.adt,
                ipts: wfm.ipts,
                iplh: wfm.iplh,
                targetC: wfm.targetC,
              }
            : row
        );
        return { ...prev, wfm, dailyForecast };
      });
    },
    [commitState]
  );

  const handleAutoBalance = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      shifts: autoBalanceShifts(prev),
    }));
    showToast(lang === 'th' ? 'ปรับสมดุลกะตาม Target C. เรียบร้อย' : 'Auto-balanced shifts to Target C.');
  }, [commitState, lang, showToast]);

  const handleOpenOptimize = useCallback(async () => {
    setOptimizeOpen(true);
    setOptimizeLoading(true);
    const result = await requestOptimizeOptions(state, syncConfig.secret);
    setOptimizeEngine(result.engine);
    setOptimizeOptions(result.options);
    setOptimizeLoading(false);
  }, [state, syncConfig.secret]);

  const handleApplyOptimize = useCallback(
    (opt: OptimizeOption) => {
      commitState((prev) => ({
        ...prev,
        shifts: getOrderedShifts(opt.shifts),
      }));
      setOptimizeOpen(false);
      showToast(
        lang === 'th' ? `ใช้แผน "${opt.name}" เรียบร้อย` : `Applied "${opt.name}"`
      );
    },
    [commitState, lang, showToast]
  );

  const handleAddShift = useCallback(() => {
    commitState((prev) => {
      const nextShift: Shift = {
        id: `S-${Date.now().toString(36)}`,
        type: 'MID',
        role: 'FT',
        start: 510,
        end: 1050,
        breakStart: 780,
        ncBlocks: [],
        locked: false,
      };
      return { ...prev, shifts: getOrderedShifts([...prev.shifts, nextShift]) };
    });
  }, [commitState]);

  const handleUpdateShift = useCallback(
    (id: string, patch: Partial<Shift>) => {
      commitState((prev) => ({
        ...prev,
        shifts: getOrderedShifts(
          prev.shifts.map((s) => (s.id === id ? { ...s, ...patch } : s))
        ),
      }));
    },
    [commitState]
  );

  const handleDeleteShift = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        shifts: prev.shifts.filter((s) => s.id !== id),
      }));
    },
    [commitState]
  );

  const handleAddNcBlock = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        shifts: prev.shifts.map((s) => {
          if (s.id !== id) return s;
          const start = Math.min(s.end - 30, Math.max(s.start, 840));
          return {
            ...s,
            ncBlocks: [...s.ncBlocks, { start, end: start + 30, label: 'Admin / NC' }],
          };
        }),
      }));
    },
    [commitState]
  );

  const handleRemoveNcBlock = useCallback(
    (id: string, ncIdx: number) => {
      commitState((prev) => ({
        ...prev,
        shifts: prev.shifts.map((s) =>
          s.id === id
            ? { ...s, ncBlocks: s.ncBlocks.filter((_, idx) => idx !== ncIdx) }
            : s
        ),
      }));
    },
    [commitState]
  );

  // Weekly handlers
  const handleUpdateStaffShift = useCallback(
    (staffId: string, dayIdx: number, code: WeeklyShiftCode) => {
      commitState((prev) => ({
        ...prev,
        weeklyStaff: prev.weeklyStaff.map((m) =>
          m.id === staffId
            ? { ...m, shifts: m.shifts.map((c, idx) => (idx === dayIdx ? code : c)) }
            : m
        ),
      }));
    },
    [commitState]
  );

  const handleUpdateStaffInfo = useCallback(
    (staffId: string, patch: Partial<Pick<StaffMember, 'name' | 'role' | 'maxHrs'>>) => {
      commitState((prev) => ({
        ...prev,
        weeklyStaff: prev.weeklyStaff.map((m) => (m.id === staffId ? { ...m, ...patch } : m)),
      }));
    },
    [commitState]
  );

  const handleAddStaff = useCallback(() => {
    commitState((prev) => {
      const nextNum = prev.weeklyStaff.length + 1;
      const newStaff: StaffMember = {
        id: `W-${Date.now().toString(36)}`,
        name: `Staff ${nextNum}`,
        role: 'FT',
        maxHrs: 48,
        shifts: ['OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF'],
        unavailable: [false, false, false, false, false, false, false],
      };
      return { ...prev, weeklyStaff: [...prev.weeklyStaff, newStaff] };
    });
  }, [commitState]);

  const handleDeleteStaff = useCallback(
    (staffId: string) => {
      commitState((prev) => {
        if (prev.weeklyStaff.length <= 1) return prev;
        return { ...prev, weeklyStaff: prev.weeklyStaff.filter((m) => m.id !== staffId) };
      });
    },
    [commitState]
  );

  const handleToggleUnavailable = useCallback(
    (staffId: string, dayIdx: number) => {
      commitState((prev) => ({
        ...prev,
        weeklyStaff: prev.weeklyStaff.map((m) =>
          m.id === staffId
            ? {
                ...m,
                unavailable: m.unavailable.map((u, idx) => (idx === dayIdx ? !u : u)),
              }
            : m
        ),
      }));
    },
    [commitState]
  );

  // Forecast handlers
  const handleUpdateForecastRow = useCallback(
    (idx: number, patch: Partial<DailyForecastRow>) => {
      commitState((prev) => {
        const dailyForecast = prev.dailyForecast.map((row, i) =>
          i === idx ? { ...row, ...patch } : row
        );
        const activeRow = dailyForecast[prev.activeDay];
        return {
          ...prev,
          dailyForecast,
          wfm:
            idx === prev.activeDay && activeRow
              ? {
                  adt: activeRow.forecastAdt,
                  ipts: activeRow.ipts,
                  iplh: activeRow.iplh,
                  targetC: activeRow.targetC,
                }
              : prev.wfm,
        };
      });
    },
    [commitState]
  );

  const handleUpdateConfig = useCallback(
    (patch: Partial<StoreConfig>) => {
      commitState((prev) => ({
        ...prev,
        config: { ...prev.config, ...patch },
      }));
    },
    [commitState]
  );

  // Scenarios & Reset
  const handleSaveScenario = useCallback(
    (name: string) => {
      commitState((prev) => ({
        ...prev,
        scenarios: [
          {
            name,
            savedAt: new Date().toISOString(),
            activeDay: prev.activeDay,
            wfm: { ...prev.wfm },
            shifts: prev.shifts.map((s) => ({ ...s, ncBlocks: [...s.ncBlocks] })),
            weeklyStaff: prev.weeklyStaff.map((m) => ({
              ...m,
              shifts: [...m.shifts],
              unavailable: [...m.unavailable],
            })),
          },
          ...prev.scenarios,
        ],
      }));
      showToast(lang === 'th' ? `บันทึกแผน "${name}" แล้ว` : `Saved scenario "${name}"`);
    },
    [commitState, lang, showToast]
  );

  const handleLoadScenario = useCallback(
    (idx: number) => {
      commitState((prev) => {
        const sc = prev.scenarios[idx];
        if (!sc) return prev;
        return {
          ...prev,
          activeDay: sc.activeDay,
          wfm: { ...sc.wfm },
          shifts: getOrderedShifts(sc.shifts),
          weeklyStaff: sc.weeklyStaff,
        };
      });
      showToast(lang === 'th' ? 'โหลดสถานการณ์จำลองเรียบร้อย' : 'Scenario loaded');
    },
    [commitState, lang, showToast]
  );

  const handleDeleteScenario = useCallback(
    (idx: number) => {
      commitState((prev) => ({
        ...prev,
        scenarios: prev.scenarios.filter((_, i) => i !== idx),
      }));
    },
    [commitState]
  );

  const handleConfirmReset = useCallback(() => {
    commitState(() => createDefaultState());
    setResetConfirmOpen(false);
    showToast(lang === 'th' ? 'รีเซ็ตกลับเป็นค่าเริ่มต้นแล้ว' : 'Reset to default schedule');
  }, [commitState, lang, showToast]);

  // CSV Export
  const handleExportCsv = useCallback(() => {
    const csv = exportScheduleCSV(state);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lst-schedule-${state.config.name.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'th' ? 'ส่งออกไฟล์ CSV เรียบร้อย' : 'Schedule CSV exported');
  }, [state, lang, showToast]);

  // Cloud Sync
  const handleCloudPull = useCallback(async () => {
    setSyncBusy(true);
    setSyncMessage(null);
    const res = await pullCloudState(syncConfig);
    setSyncBusy(false);
    if (res.ok && res.state) {
      commitState(() => res.state!);
      setSyncStatus('synced');
      setLastSyncedAt(res.updatedAt || new Date().toISOString());
      setSyncMessage(lang === 'th' ? 'ดึงข้อมูลจากคลาวด์สำเร็จ' : 'Pulled latest state from cloud.');
    } else {
      setSyncStatus('error');
      setSyncMessage(res.error || 'Failed to pull from cloud');
    }
  }, [syncConfig, commitState, lang]);

  const handleCloudPush = useCallback(async () => {
    setSyncBusy(true);
    setSyncMessage(null);
    const res = await pushCloudState(syncConfig, state, lastSyncedAt || undefined);
    setSyncBusy(false);
    if (res.ok) {
      setSyncStatus('synced');
      setLastSyncedAt(res.updatedAt || new Date().toISOString());
      setSyncMessage(lang === 'th' ? 'บันทึกข้อมูลขึ้นคลาวด์สำเร็จ' : 'Pushed state to cloud.');
    } else {
      setSyncStatus('error');
      setSyncMessage(res.error || 'Failed to push to cloud');
    }
  }, [syncConfig, state, lastSyncedAt, lang]);

  return (
    <>
      <div ref={appShellRef} id="app-shell" className="min-h-screen flex flex-col">
        {/* Offline Banner */}
        {isOffline && (
          <div
            id="offline-banner"
            role="status"
            className="bg-[var(--warning-bg)] border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--fg)] flex items-center justify-center gap-3"
          >
            <WifiOff size={14} className="text-[var(--warning)] shrink-0" />
            <span>
              {lang === 'th'
                ? 'ขณะนี้คุณกำลังใช้งานแบบออฟไลน์ การเปลี่ยนแปลงถูกบันทึกในเครื่องอัตโนมัติ'
                : 'You are currently offline. Changes are saved locally.'}
            </span>
            <button
              type="button"
              onClick={() => setIsOffline(!navigator.onLine)}
              className="ln-btn ln-btn-secondary text-xs py-1 px-2.5 min-h-[32px]"
            >
              {lang === 'th' ? 'ลองใหม่' : 'Retry'}
            </button>
          </div>
        )}

        <TopNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          storeName={state.config.name}
          lang={lang}
          onSetLang={setLang}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          canUndo={past.length > 0}
          canRedo={future.length > 0}
          onUndo={handleUndo}
          onRedo={handleRedo}
          kpiHealth={kpiHealth}
          dailyAlertCount={evaluation.violations.length}
          weeklyAlertCount={weeklyGuardrails.issues.length}
          syncStatus={syncStatus}
          onOpenSync={() => setSyncOpen(true)}
          onExportCsv={handleExportCsv}
        />

        <main className="flex-1 w-full min-w-0 max-w-[1320px] mx-auto px-4 lg:px-8 pt-5 pb-24 lg:pb-12">
          {activeTab === 'daily' && (
            <DailyView
              state={state}
              evaluation={evaluation}
              lang={lang}
              onSelectDay={handleSelectDay}
              onChangeDriver={handleChangeDriver}
              onAutoBalance={handleAutoBalance}
              onOpenOptimize={handleOpenOptimize}
              onAddShift={handleAddShift}
              onUpdateShift={handleUpdateShift}
              onDeleteShift={handleDeleteShift}
              onAddNcBlock={handleAddNcBlock}
              onRemoveNcBlock={handleRemoveNcBlock}
            />
          )}

          {activeTab === 'weekly' && (
            <WeeklyView
              state={state}
              lang={lang}
              onUpdateStaffShift={handleUpdateStaffShift}
              onUpdateStaffInfo={handleUpdateStaffInfo}
              onAddStaff={handleAddStaff}
              onDeleteStaff={handleDeleteStaff}
              onToggleUnavailable={handleToggleUnavailable}
            />
          )}

          {activeTab === 'forecast' && (
            <ForecastView
              state={state}
              lang={lang}
              onUpdateForecastRow={handleUpdateForecastRow}
              onUpdateNcBudget={(pct) => handleUpdateConfig({ ncBudgetPct: pct })}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              evaluation={evaluation}
              kpiHealth={kpiHealth}
              lang={lang}
              theme={theme}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              state={state}
              lang={lang}
              onSetLang={setLang}
              onUpdateConfig={handleUpdateConfig}
              onSaveScenario={handleSaveScenario}
              onLoadScenario={handleLoadScenario}
              onDeleteScenario={handleDeleteScenario}
              onRequestReset={() => setResetConfirmOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Modals outside #app-shell so inert does not lock modals */}
      <SmartOptimizeModal
        open={optimizeOpen}
        loading={optimizeLoading}
        engine={optimizeEngine}
        options={optimizeOptions}
        lang={lang}
        onApply={handleApplyOptimize}
        onClose={() => setOptimizeOpen(false)}
      />

      <CloudSyncModal
        open={syncOpen}
        lang={lang}
        config={syncConfig}
        busy={syncBusy}
        lastSyncedAt={lastSyncedAt}
        statusMessage={syncMessage}
        onChangeConfig={(patch) => setSyncConfig((c) => ({ ...c, ...patch }))}
        onPull={handleCloudPull}
        onPush={handleCloudPush}
        onClose={() => setSyncOpen(false)}
      />

      <ConfirmModal
        open={resetConfirmOpen}
        title={lang === 'th' ? 'ยืนยันการรีเซ็ตข้อมูล?' : 'Reset schedule to defaults?'}
        message={
          lang === 'th'
            ? 'ตารางกะและค่าที่ปรับแต่งไว้ทั้งหมดจะถูกรีเซ็ตกลับเป็นค่าเริ่มต้นของสาขา Little Walk Rattanathibet (คุณยังสามารถกด Undo ได้)'
            : 'All custom shifts and store settings will be restored to Little Walk Rattanathibet defaults (you can still Undo).'
        }
        confirmLabel={lang === 'th' ? 'ยืนยันรีเซ็ต' : 'Reset Defaults'}
        cancelLabel={lang === 'th' ? 'ยกเลิก' : 'Cancel'}
        onConfirm={handleConfirmReset}
        onCancel={() => setResetConfirmOpen(false)}
      />

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 z-50 px-3.5 py-2 rounded-[8px] bg-[var(--btn-primary)] text-[var(--btn-primary-fg)] text-xs font-medium shadow-lg"
        >
          {toast}
        </div>
      )}
    </>
  );
};

export default App;
