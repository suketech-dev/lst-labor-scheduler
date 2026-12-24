import type { AppState, OptimizeOption } from '../types/wfm';
import { buildLocalOptimizeOptions } from '../domain/wfmEngine';

export interface CloudSyncConfig {
  storeId: string;
  secret: string;
  autoSync: boolean;
}

export async function fetchHealth(): Promise<{ ok: boolean; version?: string; redis?: boolean }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return { ok: false };
    return await res.json();
  } catch {
    return { ok: false };
  }
}

export async function pullCloudState(
  cfg: CloudSyncConfig
): Promise<{ ok: boolean; state?: AppState; updatedAt?: string; error?: string }> {
  try {
    const headers: Record<string, string> = {};
    if (cfg.secret) headers['x-sync-secret'] = cfg.secret;
    const res = await fetch(`/api/state?storeId=${encodeURIComponent(cfg.storeId)}`, { headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data.error || `HTTP ${res.status}` };
    return { ok: true, state: data.state, updatedAt: data.updatedAt };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

export async function pushCloudState(
  cfg: CloudSyncConfig,
  state: AppState,
  expectedUpdatedAt?: string
): Promise<{ ok: boolean; updatedAt?: string; conflict?: boolean; error?: string }> {
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (cfg.secret) headers['x-sync-secret'] = cfg.secret;
    const res = await fetch(`/api/state?storeId=${encodeURIComponent(cfg.storeId)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ state, expectedUpdatedAt }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 409) {
      return { ok: false, conflict: true, error: data.error || 'Version conflict detected' };
    }
    if (!res.ok) return { ok: false, error: data.error || `HTTP ${res.status}` };
    return { ok: true, updatedAt: data.updatedAt };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

export async function requestOptimizeOptions(
  state: AppState,
  secret?: string
): Promise<{ engine: string; options: OptimizeOption[] }> {
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (secret) headers['x-sync-secret'] = secret;
    const res = await fetch('/api/optimize', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        config: state.config,
        wfm: state.wfm,
        shifts: state.shifts,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.options) && data.options.length > 0) {
        return { engine: data.engine || 'api-optimizer', options: data.options };
      }
    }
  } catch {
    // Graceful offline / local fallback
  }
  return { engine: 'local-heuristic', options: buildLocalOptimizeOptions(state) };
}
