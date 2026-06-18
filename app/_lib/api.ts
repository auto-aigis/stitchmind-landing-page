import type {
  User,
  Subscription,
  ParsedPattern,
  Yarn,
  Project,
  CheckoutResponse,
  VerificationResponse,
  ApiKeyStatus,
  ShareResponse,
  ExportResponse,
  ProjectRow,
} from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    let msg = `API error: ${res.status}`;
    try {
      const err = await res.json();
      const d = err.detail;
      if (typeof d === 'string') msg = d;
      else if (Array.isArray(d)) msg = d.map((e: unknown) => (e as { msg: string }).msg).join(', ');
      else if (err.error) msg = err.error;
      else if (err.message) msg = err.message;
    } catch {}
    throw new Error(msg);
  }
  return res.json();
}

export const authApi = {
  register: (email: string, password: string, displayName?: string) =>
    apiFetch<{ status: string; email: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, display_name: displayName }),
    }),

  verifyEmail: (token: string) =>
    apiFetch<{ status: string }>('/api/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),

  login: (email: string, password: string) =>
    apiFetch<User>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    apiFetch<{ status: string }>('/api/auth/logout', { method: 'POST' }),

  me: () => apiFetch<User>('/api/auth/me'),

  resendVerification: (email: string) =>
    apiFetch<{ status: string }>('/api/auth/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  subscription: () => apiFetch<Subscription>('/api/auth/subscription'),
};

export const parseApi = {
  parse: (rawText: string, detectSizingNotes?: boolean) =>
    apiFetch<ParsedPattern>('/api/parse', {
      method: 'POST',
      body: JSON.stringify({ raw_text: rawText, detect_sizing_notes: detectSizingNotes }),
    }),
};

export const yarnApi = {
  list: (params?: { weight?: string; fiber?: string; price_min?: number; price_max?: number }) => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return apiFetch<Yarn[]>(`/api/yarns${query ? `?${query}` : ''}`);
  },

  substitute: (weight: string, fiber?: string, care?: string) =>
    apiFetch<Yarn[]>('/api/yarns/substitute', {
      method: 'POST',
      body: JSON.stringify({ weight, fiber, care }),
    }),
};

export const projectApi = {
  list: () => apiFetch<Project[]>('/api/projects'),

  create: (title: string, patternId: string, rows: ParsedPattern['rows']) =>
    apiFetch<Project>('/api/projects', {
      method: 'POST',
      body: JSON.stringify({ title, pattern_id: patternId, rows }),
    }),

  get: (projectId: string) => apiFetch<Project>(`/api/projects/${projectId}`),

  update: (projectId: string, data: { title?: string; current_row?: number; notes?: string }) =>
    apiFetch<Project>(`/api/projects/${projectId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  updateRows: (projectId: string, rows: { row_id: string; is_complete: boolean }[]) =>
    apiFetch<Project>(`/api/projects/${projectId}/rows`, {
      method: 'PATCH',
      body: JSON.stringify(rows),
    }),

  delete: (projectId: string) =>
    apiFetch<{ status: string }>(`/api/projects/${projectId}`, { method: 'DELETE' }),

  share: (projectId: string) =>
    apiFetch<ShareResponse>(`/api/projects/${projectId}/share`, { method: 'POST' }),

  getShared: (token: string) => apiFetch<Project>(`/api/projects/shared/${token}`),
};

export const settingsApi = {
  getApiKey: () => apiFetch<ApiKeyStatus>('/api/settings/apikey'),

  setApiKey: (apiKey: string) =>
    apiFetch<ApiKeyStatus>('/api/settings/apikey', {
      method: 'POST',
      body: JSON.stringify({ api_key: apiKey }),
    }),
};

export const paymentApi = {
  checkout: (tier: string, billingInterval: string) =>
    apiFetch<CheckoutResponse>('/api/payments/checkout', {
      method: 'POST',
      body: JSON.stringify({ tier, billing_interval: billingInterval }),
    }),

  verifyTransaction: (transactionId: string) =>
    apiFetch<VerificationResponse>('/api/payments/verify-transaction', {
      method: 'POST',
      body: JSON.stringify({ transaction_id: transactionId }),
    }),
};

export const exportApi = {
  export: (projectId: string, format: 'text' | 'pdf' = 'text') =>
    apiFetch<ExportResponse>(`/api/export/${projectId}?format=${format}`, { method: 'POST' }),
};