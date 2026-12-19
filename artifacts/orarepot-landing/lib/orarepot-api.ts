import { API_BASE_URL } from '@/lib/hosts';
import {
  persistSession,
  getMerchantId,
  getStoredUser,
  getToken,
  setMerchantId,
  type AuthUser,
} from '@/lib/session';
import {
  OTP_COST_PER_MESSAGE,
  PLATFORM_OTP_DEFAULTS,
  authTemplateBody,
  isPlatformOtpName,
  platformOtpByName,
  type OtpTemplate,
  type OtpTemplateCategory,
  type OtpTemplateStatus,
} from '@/lib/otp-templates';

export { authTemplateBody };
import type { TeamMember, MemberRole, MemberStatus } from '@/lib/members';
import type { OtpLog } from '@/lib/otp-logs';
import type {
  OtpApiKey,
  OtpApiRequestLog,
  OtpWebhook,
  OtpWebhookDelivery,
} from '@/lib/otp-developer';
import type { BillingAccount, Invoice } from '@/lib/billing';
import { LOCALE_STORAGE_KEY } from '@/lib/i18n/config';

const EMPTY_SERIES = [
  { label: '—', delivered: 0, sent: 0, read: 0 },
];

async function readError(res: Response): Promise<string> {
  try {
    const json = (await res.json()) as { error?: string };
    if (json.error) return json.error;
  } catch {
    /* ignore */
  }
  return `HTTP ${res.status}`;
}

export async function api<T = unknown>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('content-type') && init.body) {
    headers.set('content-type', 'application/json');
  }
  const token = getToken();
  if (token) headers.set('authorization', `Bearer ${token}`);
  const res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  if (!res.ok) throw new Error(await readError(res));
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  if (!text.trim()) return undefined as T;
  return JSON.parse(text) as T;
}

function slugify(name: string, email: string) {
  const base = (name || email.split('@')[0] || 'merchant')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 28);
  return `${base || 'merchant'}-${Date.now().toString(36)}`;
}

type MerchantRow = { id: string; slug?: string; display_name?: string };
type MemberRow = {
  id: string;
  merchant_id: string;
  email?: string;
  full_name?: string | null;
  role?: string;
  status?: string;
  team_id?: string | null;
};

let workspaceBootstrap: Promise<string> | null = null;

async function existingMerchantId(): Promise<string | null> {
  const memberships = await api<MemberRow[]>('/members/me').catch(() => [] as MemberRow[]);
  const active = memberships.find((row) => row.status === 'active' && row.merchant_id);
  return active?.merchant_id ?? null;
}

export function bootstrapWorkspace(user: AuthUser, displayName?: string) {
  if (!workspaceBootstrap) {
    workspaceBootstrap = createWorkspace(user, displayName).finally(() => {
      workspaceBootstrap = null;
    });
  }
  return workspaceBootstrap;
}

async function createWorkspace(user: AuthUser, displayName?: string) {
  const already = await existingMerchantId();
  if (already) {
    persistSession({
      token: getToken() ?? '',
      user,
      merchantId: already,
    });
    return already;
  }
  const name = displayName?.trim() || user.full_name || user.email.split('@')[0];
  const merchant = await api<MerchantRow>('/merchant', {
    method: 'POST',
    body: JSON.stringify({
      slug: slugify(name, user.email),
      displayName: name,
      locale: 'id',
    }),
  });
  await api('/members/owners', {
    method: 'POST',
    body: JSON.stringify({
      merchantId: merchant.id,
      email: user.email,
      fullName: user.full_name,
    }),
  });
  await api('/billing/wallets', {
    method: 'POST',
    body: JSON.stringify({ merchant_id: merchant.id }),
  });
  for (const def of PLATFORM_OTP_DEFAULTS) {
    await api('/templates', {
      method: 'POST',
      body: JSON.stringify({
        merchantId: merchant.id,
        name: def.name,
        body: def.body,
        category: 'AUTHENTICATION',
        language: def.language,
        languageCode: def.languageCode,
        buttonLabel: def.buttonLabel,
      }),
    })
      .then((row) => {
        const id = (row as { id?: string }).id;
        if (!id) return;
        return api(`/templates/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            status: 'ACTIVE',
            statusLabel: 'Aktif',
          }),
        });
      })
      .catch(() => undefined);
  }
  persistSession({
    token: getToken() ?? '',
    user,
    merchantId: merchant.id,
  });
  return merchant.id;
}

export async function resolveMerchantId(): Promise<string> {
  const existing = getMerchantId();
  if (existing) return existing;
  const memberships = await api<MemberRow[]>('/members/me');
  const first = memberships[0];
  if (first?.merchant_id) {
    const user = getStoredUser();
    if (user && getToken()) {
      persistSession({ token: getToken()!, user, merchantId: first.merchant_id });
    }
    return first.merchant_id;
  }
  const user = getStoredUser();
  if (!user) throw new Error('not signed in');
  return bootstrapWorkspace(user);
}

export function mapTemplate(row: Record<string, unknown>): OtpTemplate {
  const status = (row.status as OtpTemplateStatus) ?? 'PENDING';
  const name = String(row.name ?? '');
  const platform = platformOtpByName(name);
  return {
    id: String(row.id),
    name,
    category: (row.category as OtpTemplateCategory) ?? 'AUTHENTICATION',
    language: platform?.language ?? String(row.language ?? 'Indonesian'),
    languageCode: platform?.languageCode ?? String(row.language_code ?? row.languageCode ?? 'id'),
    status,
    statusLabel: String(row.status_label ?? row.statusLabel ?? status),
    body: platform?.body ?? String(row.body ?? ''),
    buttonLabel: platform?.buttonLabel ?? (row.button_label ? String(row.button_label) : 'Salin Kode'),
    messagesSent: 0,
    messagesDelivered: 0,
    messagesRead: 0,
    uniqueReplies: 0,
    readRate: 0,
    amountSpent: 0,
    costPerMessage: OTP_COST_PER_MESSAGE,
    updatedAt: String(row.updated_at ?? row.created_at ?? '').slice(0, 10),
    metaId: platform?.name ?? String(row.meta_template_id ?? ''),
    series: EMPTY_SERIES,
  };
}

export async function fetchTemplates(): Promise<OtpTemplate[]> {
  const merchantId = await resolveMerchantId();
  const rows = await api<Record<string, unknown>[]>(
    `/templates?merchantId=${encodeURIComponent(merchantId)}`,
  );
  return (rows ?? []).map(mapTemplate);
}

export async function ensurePlatformTemplates(): Promise<OtpTemplate[]> {
  const existing = await fetchTemplates();
  for (const def of PLATFORM_OTP_DEFAULTS) {
    if (existing.some((item) => item.name === def.name)) continue;
    try {
      const created = await createTemplate({
        name: def.name,
        language: def.language,
        languageCode: def.languageCode,
      });
      await patchTemplate(created.id, {
        status: 'ACTIVE',
        statusLabel: 'Aktif',
      });
    } catch {
      /* duplicate name is fine */
    }
  }
  const next = await fetchTemplates();
  return next
    .filter((item) => isPlatformOtpName(item.name))
    .sort((a, b) => Number(b.languageCode === 'id') - Number(a.languageCode === 'id'));
}

export async function createTemplate(input: {
  name: string;
  language: string;
  languageCode: string;
}): Promise<OtpTemplate> {
  const merchantId = await resolveMerchantId();
  const platform = platformOtpByName(input.name);
  const row = await api<Record<string, unknown>>('/templates', {
    method: 'POST',
    body: JSON.stringify({
      merchantId,
      name: input.name,
      body: platform?.body ?? authTemplateBody(input.languageCode),
      category: 'AUTHENTICATION',
      language: platform?.language ?? input.language,
      languageCode: platform?.languageCode ?? input.languageCode,
      buttonLabel: platform?.buttonLabel ?? (input.languageCode.startsWith('en') ? 'Copy Code' : 'Salin Kode'),
    }),
  });
  return mapTemplate(row);
}

export async function patchTemplate(
  id: string,
  body: Record<string, unknown>,
): Promise<OtpTemplate> {
  const row = await api<Record<string, unknown>>(`/templates/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
  return mapTemplate(row);
}

export type OtpSendRow = {
  id: string;
  merchant_id: string;
  template_id: string;
  request_id: string;
  phone_e164: string;
  status: string;
  cost_idr: number;
  error_message?: string | null;
  provider_message_id?: string | null;
  created_at?: string;
};

export async function fetchOtpSends(): Promise<OtpSendRow[]> {
  const merchantId = await resolveMerchantId();
  return api<OtpSendRow[]>(
    `/otp/sends?merchant_id=${encodeURIComponent(merchantId)}`,
  );
}

export function mapOtpLog(row: OtpSendRow, templateName?: string): OtpLog {
  const when = row.created_at ? new Date(row.created_at) : new Date();
  return {
    id: row.id,
    waktu: when.toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }),
    nomor: row.phone_e164,
    tujuan: templateName ?? row.template_id,
    status: row.status === 'success' ? 'Success' : 'Failed',
    requestId: row.request_id,
  };
}

export async function sendOtp(input: {
  templateId: string;
  phoneE164: string;
  code: string;
}): Promise<OtpSendRow> {
  const merchantId = await resolveMerchantId();
  return api<OtpSendRow>('/otp/sends', {
    method: 'POST',
    body: JSON.stringify({
      merchant_id: merchantId,
      template_id: input.templateId,
      phone_e164: input.phoneE164,
      code: input.code,
    }),
  });
}

export type WalletRow = {
  merchant_id: string;
  remaining_idr: number;
  deposit_idr: number;
  used_otp_idr: number;
  used_broadcast_idr: number;
  used_ai_idr: number;
  trial_otp_used?: number;
  trial_otp_limit?: number;
  trial_otp_left?: number;
};

export type WalletQuota = {
  remainingIdr: number;
  trialOtpLeft: number;
};

export async function fetchWallet(): Promise<BillingAccount> {
  const merchantId = await resolveMerchantId();
  const row = await api<WalletRow>(`/billing/wallets/${merchantId}`);
  return {
    deposit: Number(row.deposit_idr ?? 0),
    usage: {
      otp: { feature: 'otp', used: Number(row.used_otp_idr ?? 0), unitCost: 600 },
      broadcast: {
        feature: 'broadcast',
        used: Number(row.used_broadcast_idr ?? 0),
        unitCost: 450,
      },
      ai: { feature: 'ai', used: Number(row.used_ai_idr ?? 0), unitCost: 50 },
    },
  };
}

export async function fetchWalletQuota(): Promise<WalletQuota> {
  const merchantId = await resolveMerchantId();
  try {
    const row = await api<WalletRow>(`/billing/wallets/${merchantId}`);
    const used = Number(row.trial_otp_used ?? 0);
    const limit = Number(row.trial_otp_limit ?? 3);
    return {
      remainingIdr: Number(row.remaining_idr ?? 0),
      trialOtpLeft: Number(row.trial_otp_left ?? Math.max(0, limit - used)),
    };
  } catch {
    return { remainingIdr: 0, trialOtpLeft: 0 };
  }
}

export async function fetchWalletRemaining(): Promise<number> {
  return (await fetchWalletQuota()).remainingIdr;
}

export type TopupPending = {
  payment_id: string;
  order_id: string;
  status: string;
  amount_idr: number;
  payment_type?: string | null;
  qr_string?: string | null;
  qr_url?: string | null;
  bank?: string | null;
  va_number?: string | null;
  biller_code?: string | null;
  snap_token?: string | null;
  redirect_url?: string | null;
  expires_at?: string | null;
  emailed?: boolean;
};

export async function createTopup(input: {
  amountIdr: number;
  customerName: string;
  customerRef?: string;
  customerEmail?: string;
  language?: string;
  origin?: string;
  method?: 'qris' | 'va';
  bank?: string;
}): Promise<TopupPending> {
  const merchantId = await resolveMerchantId();
  return api<TopupPending>('/billing/topups', {
    method: 'POST',
    body: JSON.stringify({
      merchant_id: merchantId,
      amount_idr: input.amountIdr,
      customer_name: input.customerName,
      customer_ref: input.customerRef,
      customer_email: input.customerEmail,
      language: input.language,
      origin: input.origin,
      method: input.method,
      bank: input.bank,
    }),
  });
}

/** @deprecated Use createTopup — wallet is credited only after Midtrans callback. */
export async function topupWallet(amountIdr: number, customerName: string) {
  return createTopup({ amountIdr, customerName });
}

export type PaymentRow = {
  id: string;
  merchant_id: string;
  order_id: string;
  amount_idr: number;
  status: string;
  snap_token?: string | null;
  paid_at?: string | null;
  payment_type?: string | null;
  expires_at?: string | null;
  qr_string?: string | null;
  va_number?: string | null;
  biller_code?: string | null;
  bank?: string | null;
};

export async function fetchPayment(orderId: string): Promise<PaymentRow> {
  return api<PaymentRow>(`/billing/payments/${encodeURIComponent(orderId)}`);
}

export async function fetchInvoices(): Promise<Invoice[]> {
  const merchantId = await resolveMerchantId();
  const rows = await api<
    {
      id: string;
      number: string;
      label: string;
      amount_idr: number;
      status: string;
      issued_on: string;
      order_id?: string | null;
      payment_type?: string | null;
      expires_at?: string | null;
    }[]
  >(`/billing/invoices/${merchantId}`);
  return (rows ?? []).map((row) => ({
    id: row.number || row.id,
    label: row.label,
    date: row.issued_on,
    status: row.status === 'paid' ? 'paid' : row.status === 'void' ? 'void' : 'pending',
    amount: Number(row.amount_idr ?? 0),
    orderId: row.order_id || undefined,
    paymentType: row.payment_type || undefined,
    expiresAt: row.expires_at || undefined,
  }));
}

export function mapMember(row: MemberRow): TeamMember {
  return {
    id: row.id,
    fullName: row.full_name || row.email || 'Member',
    email: row.email || '',
    role: (row.role as MemberRole) || 'agent',
    status: (row.status as MemberStatus) || 'invited',
    teamName: null,
  };
}

export async function fetchMembers(): Promise<TeamMember[]> {
  const merchantId = await resolveMerchantId();
  const rows = await api<MemberRow[]>(
    `/members?merchantId=${encodeURIComponent(merchantId)}`,
  );
  return (rows ?? []).map(mapMember);
}

export type AllowedMerchant = {
  merchantId: string;
  displayName: string;
  role: string;
};

export async function fetchAllowedMerchants(): Promise<AllowedMerchant[]> {
  const rows = await api<MemberRow[]>('/members/me');
  const seen = new Set<string>();
  const unique = (rows ?? []).filter((row) => {
    if (!row.merchant_id || seen.has(row.merchant_id)) return false;
    seen.add(row.merchant_id);
    return true;
  });
  return Promise.all(
    unique.map(async (row) => {
      let displayName = 'Merchant';
      try {
        const merchant = await api<{ display_name?: string }>(`/merchant/${row.merchant_id}`);
        if (merchant.display_name?.trim()) displayName = merchant.display_name.trim();
      } catch {
        /* name is optional; membership still counts */
      }
      return {
        merchantId: row.merchant_id,
        displayName,
        role: row.role || 'agent',
      };
    }),
  );
}

export function activateMerchant(merchantId: string) {
  setMerchantId(merchantId);
}

export async function inviteMemberApi(input: {
  email: string;
  fullName: string;
  role: Exclude<MemberRole, 'owner'>;
  locale?: 'id' | 'en';
}): Promise<TeamMember> {
  const merchantId = await resolveMerchantId();
  const locale =
    input.locale ??
    (typeof window !== 'undefined' && localStorage.getItem(LOCALE_STORAGE_KEY) === 'en'
      ? 'en'
      : 'id');
  let merchantName = '';
  try {
    const merchant = await api<{ display_name?: string }>(`/merchant/${merchantId}`);
    merchantName = merchant.display_name?.trim() ?? '';
  } catch {
    /* invite still sends without a display name */
  }
  const row = await api<MemberRow & { memberId?: string; emailed?: boolean }>('/members/invites', {
    method: 'POST',
    body: JSON.stringify({
      merchantId,
      email: input.email,
      fullName: input.fullName,
      role: input.role,
      locale,
      merchantName: merchantName || undefined,
    }),
  });
  return {
    id: row.memberId || row.id,
    fullName: input.fullName || input.email,
    email: input.email,
    role: input.role,
    status: 'invited',
    teamName: null,
  };
}

export async function acceptInviteApi(id: string, token: string) {
  return api<{ ok: boolean; memberId: string; merchantId: string }>(
    `/members/invites/${id}/accept`,
    {
      method: 'POST',
      body: JSON.stringify({ token }),
    },
  );
}

export async function declineInviteApi(id: string, token: string) {
  return api<{ ok: boolean; memberId: string }>(`/members/invites/${id}/decline`, {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export async function removeMemberApi(id: string) {
  return api<{ ok: boolean }>(`/members/${id}`, { method: 'DELETE' });
}

export async function updateMemberRoleApi(id: string, role: Exclude<MemberRole, 'owner'>) {
  return api<{ id: string; role: string }>(`/members/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ role }),
  });
}

export async function fetchApiKeys(): Promise<OtpApiKey[]> {
  const merchantId = await resolveMerchantId();
  const rows = await api<
    {
      id: string;
      name: string;
      prefix: string;
      last4: string;
      created_at: string;
      last_used_at?: string | null;
      revoked_at?: string | null;
    }[]
  >(`/developer/keys?merchantId=${encodeURIComponent(merchantId)}`);
  return (rows ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    prefix: row.prefix,
    last4: row.last4,
    createdAt: row.created_at,
    lastUsedAt: row.last_used_at ?? undefined,
    revoked: Boolean(row.revoked_at),
  }));
}

export async function createApiKeyApi(name: string): Promise<{ key: OtpApiKey; secret: string }> {
  const merchantId = await resolveMerchantId();
  const row = await api<{
    id: string;
    name: string;
    prefix: string;
    last4: string;
    created_at?: string;
    key: string;
  }>('/developer/keys', {
    method: 'POST',
    body: JSON.stringify({ merchantId, name }),
  });
  return {
    secret: row.key,
    key: {
      id: row.id,
      name: row.name,
      prefix: row.prefix,
      last4: row.last4,
      createdAt: row.created_at ?? new Date().toISOString(),
      revoked: false,
    },
  };
}

export async function revokeApiKeyApi(id: string) {
  await api(`/developer/keys/${id}`, { method: 'DELETE' });
}

export async function fetchWebhook(): Promise<OtpWebhook | null> {
  const merchantId = await resolveMerchantId();
  const row = await api<{
    id: string;
    url: string;
    enabled: boolean;
    events?: string[];
    created_at?: string;
  } | null>(`/developer/webhooks?merchantId=${encodeURIComponent(merchantId)}`);
  if (!row?.id) return null;
  return {
    id: row.id,
    url: row.url,
    secret: '',
    events: (row.events as OtpWebhook['events']) ?? ['otp.sent', 'otp.failed'],
    enabled: row.enabled,
    updatedAt: row.created_at ?? new Date().toISOString(),
  };
}

export async function saveWebhookApi(url: string, enabled: boolean) {
  const merchantId = await resolveMerchantId();
  return api<{ id: string; url: string; secret?: string; enabled: boolean }>(
    '/developer/webhooks',
    {
      method: 'PUT',
      body: JSON.stringify({ merchantId, url, enabled }),
    },
  );
}

export async function fetchApiRequestLogs(): Promise<OtpApiRequestLog[]> {
  const merchantId = await resolveMerchantId();
  const rows = await api<
    {
      id: string;
      method: string;
      path: string;
      status: number;
      created_at: string;
      prefix?: string | null;
      last4?: string | null;
    }[]
  >(`/developer/request-logs?merchantId=${encodeURIComponent(merchantId)}`);
  return (rows ?? []).map((row) => ({
    id: row.id,
    method: row.method,
    path: row.path,
    status: Number(row.status),
    createdAt: row.created_at,
    keyPrefix: row.prefix ? `${row.prefix}…${row.last4 ?? ''}` : '—',
  }));
}

export async function fetchWebhookDeliveries(): Promise<OtpWebhookDelivery[]> {
  const merchantId = await resolveMerchantId();
  const rows = await api<
    {
      id: string;
      event: string;
      url: string;
      status: string;
      http_status?: number | null;
      created_at: string;
    }[]
  >(`/developer/webhook-deliveries?merchantId=${encodeURIComponent(merchantId)}`);
  return (rows ?? []).map((row) => ({
    id: row.id,
    event: (row.event === 'otp.failed' ? 'otp.failed' : 'otp.sent') as OtpWebhookDelivery['event'],
    url: row.url,
    status: row.status === 'success' ? 'Success' : 'Failed',
    code: Number(row.http_status ?? 0),
    createdAt: row.created_at,
  }));
}

export async function fetchIpAllowlist(): Promise<string[]> {
  const merchantId = await resolveMerchantId();
  const row = await api<{ ips?: string[] }>(
    `/developer/ip-allowlist?merchantId=${encodeURIComponent(merchantId)}`,
  );
  return row?.ips ?? [];
}

export async function saveIpAllowlist(ips: string[]): Promise<string[]> {
  const merchantId = await resolveMerchantId();
  const row = await api<{ ips?: string[] }>('/developer/ip-allowlist', {
    method: 'PUT',
    body: JSON.stringify({ merchantId, ips }),
  });
  return row?.ips ?? [];
}

export type WabaRow = {
  id: string;
  phone_e164?: string | null;
  display_name?: string | null;
  meta_waba_id?: string | null;
  meta_phone_id?: string | null;
  status?: string;
};

export async function fetchWaba(): Promise<WabaRow[]> {
  const merchantId = await resolveMerchantId();
  return api<WabaRow[]>(`/merchant/${merchantId}/waba`);
}

export async function connectWaba(input: {
  displayName?: string;
  metaWabaId?: string;
  metaPhoneId?: string;
}) {
  const merchantId = await resolveMerchantId();
  return api(`/merchant/${merchantId}/waba`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function patchMe(fullName: string) {
  return api<AuthUser>('/auth/me', {
    method: 'PATCH',
    body: JSON.stringify({ full_name: fullName }),
  });
}

export async function logoutApi() {
  try {
    await api('/auth/logout', { method: 'POST' });
  } catch {
    /* ignore */
  }
}
