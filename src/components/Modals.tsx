import React, { useEffect } from 'react';
import { Check, CloudDownload, CloudUpload, Loader2, Sparkles, X } from 'lucide-react';
import type { CloudSyncConfig } from '../services/api';
import type { Lang, OptimizeOption } from '../types/wfm';

interface ModalShellProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ open, title, subtitle, onClose, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] ln-card p-5 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-semibold text-[var(--fg)]">{title}</h2>
            {subtitle && <p className="text-[12px] text-[var(--muted)] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="gh-icon-btn shrink-0"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

interface SmartOptimizeModalProps {
  open: boolean;
  loading: boolean;
  engine: string;
  options: OptimizeOption[];
  lang: Lang;
  onApply: (option: OptimizeOption) => void;
  onClose: () => void;
}

export const SmartOptimizeModal: React.FC<SmartOptimizeModalProps> = ({
  open,
  loading,
  engine,
  options,
  lang,
  onApply,
  onClose,
}) => (
  <ModalShell
    open={open}
    title={lang === 'th' ? 'Smart Optimize — เปรียบเทียบตัวเลือกกะ' : 'Smart Optimize — Schedule Options'}
    subtitle={
      engine
        ? `${lang === 'th' ? 'ประมวลผลด้วย' : 'Engine'}: ${engine}`
        : lang === 'th'
          ? 'กำลังคำนวณตัวเลือกกะที่เหมาะสมที่สุด'
          : 'Computing optimal shift allocations'
    }
    onClose={onClose}
  >
    {loading ? (
      <div className="py-10 flex flex-col items-center justify-center gap-2 text-xs text-[var(--muted)]">
        <Loader2 size={20} className="animate-spin text-[var(--fg)]" />
        <span>{lang === 'th' ? 'กำลังคำนวณด้วย OR-Tools / Heuristic...' : 'Running solver...'}</span>
      </div>
    ) : (
      <div className="space-y-2.5 max-h-[60vh] overflow-y-auto">
        {options.map((opt) => (
          <div
            key={opt.name}
            className="border border-[var(--border)] rounded-[10px] p-3.5 bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles size={13} className="text-[var(--accent)]" />
                <span className="text-[13.5px] font-semibold text-[var(--fg)]">{opt.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[12px] text-[var(--muted)] tabular-nums">
                <span>Floor {opt.floorHrs.toFixed(1)}h</span>
                <span>NC {opt.ncHrs.toFixed(1)}h</span>
                <span>
                  VTI {opt.vtiPct >= 0 ? '+' : ''}
                  {opt.vtiPct.toFixed(1)}%
                </span>
                <span>
                  Violations: {opt.floorViolations + opt.peakViolations}
                </span>
              </div>
            </div>
            <button type="button" onClick={() => onApply(opt)} className="ln-btn ln-btn-primary text-xs">
              <Check size={13} />
              <span>{lang === 'th' ? 'ใช้แผนนี้' : 'Apply'}</span>
            </button>
          </div>
        ))}
      </div>
    )}
  </ModalShell>
);

interface CloudSyncModalProps {
  open: boolean;
  lang: Lang;
  config: CloudSyncConfig;
  busy: boolean;
  lastSyncedAt: string | null;
  statusMessage: string | null;
  onChangeConfig: (patch: Partial<CloudSyncConfig>) => void;
  onPull: () => void;
  onPush: () => void;
  onClose: () => void;
}

export const CloudSyncModal: React.FC<CloudSyncModalProps> = ({
  open,
  lang,
  config,
  busy,
  lastSyncedAt,
  statusMessage,
  onChangeConfig,
  onPull,
  onPush,
  onClose,
}) => (
  <ModalShell
    open={open}
    title={lang === 'th' ? 'ซิงก์ข้อมูลคลาวด์ (Cloud Sync)' : 'Cloud Sync (Upstash Redis)'}
    subtitle={
      lang === 'th'
        ? 'เชื่อมกับ Vercel API (/api/state) พร้อม Optimistic Locking ป้องกันการเขียนทับ'
        : 'Syncs with Vercel Serverless /api/state with optimistic version locking'
    }
    onClose={onClose}
  >
    <div className="space-y-3">
      <label className="block space-y-1">
        <span className="text-[12px] text-[var(--muted)] font-medium">Store ID</span>
        <input
          type="text"
          value={config.storeId}
          onChange={(e) => onChangeConfig({ storeId: e.target.value })}
          className="ln-input w-full"
          placeholder="little-walk-rattanathibet"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-[12px] text-[var(--muted)] font-medium">
          {lang === 'th' ? 'รหัสลับ API (Optional Sync Secret)' : 'Sync Secret (Optional)'}
        </span>
        <input
          type="password"
          value={config.secret}
          onChange={(e) => onChangeConfig({ secret: e.target.value })}
          className="ln-input w-full"
          placeholder="x-sync-secret"
        />
      </label>

      {lastSyncedAt && (
        <div className="text-[11px] text-[var(--muted)] tabular-nums">
          {lang === 'th' ? 'ซิงก์ล่าสุด:' : 'Last synced:'} {new Date(lastSyncedAt).toLocaleString()}
        </div>
      )}

      {statusMessage && (
        <div className="text-[12px] px-3 py-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg)]">
          {statusMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <button type="button" disabled={busy} onClick={onPull} className="ln-btn ln-btn-secondary">
          <CloudDownload size={14} />
          <span>{lang === 'th' ? 'ดึงจากคลาวด์' : 'Pull'}</span>
        </button>
        <button type="button" disabled={busy} onClick={onPush} className="ln-btn ln-btn-primary">
          <CloudUpload size={14} />
          <span>{lang === 'th' ? 'บันทึกขึ้นคลาวด์' : 'Push'}</span>
        </button>
      </div>
    </div>
  </ModalShell>
);

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}) => (
  <ModalShell open={open} title={title} onClose={onCancel}>
    <p className="text-[13px] text-[var(--muted)] leading-relaxed">{message}</p>
    <div className="flex items-center justify-end gap-2 pt-2">
      <button type="button" onClick={onCancel} className="ln-btn ln-btn-secondary">
        {cancelLabel}
      </button>
      <button type="button" onClick={onConfirm} className="ln-btn ln-btn-danger">
        {confirmLabel}
      </button>
    </div>
  </ModalShell>
);
