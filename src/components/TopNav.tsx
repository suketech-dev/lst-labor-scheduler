import React from 'react';
import {
  type LucideIcon,
  BarChart3,
  Calendar,
  Download,
  LayoutGrid,
  Moon,
  Redo2,
  Settings,
  Sun,
  TrendingUp,
  Undo2,
} from 'lucide-react';
import type { KpiHealthSummary, Lang, TabId, ThemeMode } from '../types/wfm';

interface TopNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  storeName: string;
  lang: Lang;
  onSetLang: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  kpiHealth: KpiHealthSummary;
  dailyAlertCount: number;
  weeklyAlertCount: number;
  syncStatus: 'local' | 'synced' | 'error';
  onOpenSync: () => void;
  onExportCsv: () => void;
}

const TABS: { id: TabId; labelEn: string; labelTh: string; Icon: LucideIcon }[] = [
  { id: 'daily', labelEn: 'Today', labelTh: 'วันนี้', Icon: Calendar },
  { id: 'weekly', labelEn: 'Weekly Roster', labelTh: 'ตารางสัปดาห์', Icon: LayoutGrid },
  { id: 'forecast', labelEn: 'Forecast & NC', labelTh: 'พยากรณ์ & NC', Icon: TrendingUp },
  { id: 'dashboard', labelEn: 'KPI Analytics', labelTh: 'วิเคราะห์ KPI', Icon: BarChart3 },
  { id: 'settings', labelEn: 'Settings', labelTh: 'ตั้งค่า', Icon: Settings },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  storeName,
  lang,
  onSetLang,
  theme,
  onToggleTheme,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  kpiHealth,
  dailyAlertCount,
  weeklyAlertCount,
  syncStatus,
  onOpenSync,
  onExportCsv,
}) => {
  const ringCircumference = 97.4;
  const ringOffset = ringCircumference * (1 - kpiHealth.score / kpiHealth.total);
  const ringColor =
    kpiHealth.complianceStatus === 'red' || kpiHealth.vtiStatus === 'red'
      ? 'var(--danger)'
      : kpiHealth.score === 5
        ? 'var(--success)'
        : 'var(--warning)';

  const syncDotClass =
    syncStatus === 'synced'
      ? 'bg-[var(--success)]'
      : syncStatus === 'error'
        ? 'bg-[var(--danger)]'
        : 'bg-[var(--muted)]';

  const activeTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <>
      <header className="ln-header sticky top-0 z-30 no-print">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8 py-2 flex items-center justify-between gap-3">
          {/* Left: Minimal Brand + Inline Workspace Tabs */}
          <div className="flex items-center gap-3 min-w-0 flex-1 overflow-hidden">
            <div className="flex items-center gap-2 min-w-0 lg:shrink-0 overflow-hidden">
              <span
                className="w-6 h-6 rounded-md bg-[var(--btn-primary)] text-[var(--btn-primary-fg)] flex items-center justify-center text-[11px] font-bold tracking-tight"
                aria-hidden="true"
              >
                L
              </span>
              <div className="min-w-0 leading-tight">
                <div className="text-[13.5px] font-semibold text-[var(--fg)] tracking-[-0.015em] truncate">
                  LST Scheduler
                </div>
                <div className="text-[11px] text-[var(--muted)] truncate lg:hidden">
                  {lang === 'th' ? activeTabMeta.labelTh : activeTabMeta.labelEn} • {storeName}
                </div>
              </div>
              <span className="hidden 2xl:inline-block text-xs text-[var(--muted)] pl-2 border-l border-[var(--border)] truncate max-w-[160px]">
                {storeName}
              </span>
            </div>

            <nav role="tablist" aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
              {TABS.map((t) => {
                const isActive = activeTab === t.id;
                const badge =
                  t.id === 'daily' ? dailyAlertCount : t.id === 'weekly' ? weeklyAlertCount : 0;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTab(t.id)}
                    className={`ln-tab ${isActive ? 'active' : ''}`}
                  >
                    <span>{lang === 'th' ? t.labelTh : t.labelEn}</span>
                    {badge > 0 && (
                      <span
                        className={`gh-counter tabular-nums ${
                          t.id === 'daily'
                            ? 'bg-[var(--danger)] text-white'
                            : 'bg-[var(--warning)] text-white'
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Quiet Desktop Utilities */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('dashboard')}
              className="gh-icon-btn gap-1.5 px-2.5 border border-[var(--border)] bg-[var(--surface)]"
              title="5-KPI Store Health Scorecard"
            >
              <svg width="16" height="16" viewBox="0 0 40 40" className="-rotate-90" aria-hidden="true">
                <circle cx="20" cy="20" r="15.5" fill="none" stroke="var(--border)" strokeWidth="5" />
                <circle
                  cx="20"
                  cy="20"
                  r="15.5"
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <span className="text-xs font-semibold text-[var(--fg)] tabular-nums">
                {kpiHealth.score}/{kpiHealth.total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSetLang('en')}
              className={`gh-icon-btn ${lang === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onSetLang('th')}
              className={`gh-icon-btn ${lang === 'th' ? 'active' : ''}`}
            >
              TH
            </button>
            <span className="w-px h-4 bg-[var(--border)] mx-0.5" />
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
              className="gh-icon-btn"
            >
              <Undo2 size={14} />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
              className="gh-icon-btn"
            >
              <Redo2 size={14} />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Light or Dark Mode"
              aria-pressed={theme === 'dark'}
              title="Toggle Light / Dark Mode"
              className="gh-icon-btn"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button
              type="button"
              onClick={onOpenSync}
              className="gh-icon-btn gap-1.5 px-2"
              title="Cloud Sync"
            >
              <span className={`w-2 h-2 rounded-full ${syncDotClass}`} />
              <span className="text-xs">{syncStatus === 'synced' ? 'Synced' : 'Local'}</span>
            </button>
            <button type="button" onClick={onExportCsv} className="ln-btn ln-btn-secondary px-3 text-xs">
              <Download size={13} />
              <span>{lang === 'th' ? 'ส่งออก CSV' : 'Export CSV'}</span>
            </button>
          </div>

          {/* Right: Mobile Compact Actions (Strictly 3 buttons for 360px safety) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Dark Mode"
              className="ln-btn ln-btn-secondary px-2.5"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              type="button"
              onClick={onOpenSync}
              aria-label="Cloud Sync"
              className="ln-btn ln-btn-secondary px-2.5"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${syncDotClass}`} />
            </button>
            <button
              type="button"
              onClick={onExportCsv}
              aria-label="Export CSV"
              className="ln-btn ln-btn-primary px-3 text-xs"
            >
              CSV
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (< 1024px) */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 ln-header border-t border-[var(--border)] px-2 py-1.5 flex items-center gap-1 no-print"
      >
        {TABS.map(({ id, labelEn, labelTh, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`bnav-btn ${isActive ? 'active' : ''}`}
            >
              <Icon size={17} />
              <span className="truncate max-w-[64px]">{lang === 'th' ? labelTh : labelEn.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
