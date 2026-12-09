interface SessionPermission {
  exists: boolean;
  revoked: boolean;
  validUntil: bigint;
  maxUsdcSpendLimit: bigint;
  currentUsdcSpent: bigint;
}

const REGISTRATION_SECONDS = 30n * 24n * 60n * 60n;
const MIN_REMAINING_USDC_BASE_UNITS = 10_000_000n;

export function serializeDelegationExpiry(seconds: bigint): string {
  // External registrations can use uint64 expiries beyond the JavaScript calendar range.
  return new Date(Number(seconds) * 1000).toJSON() ?? seconds.toString();
}

export function formatDelegationExpiry(expiry: string, locale: string): string {
  if (/^\d{13,20}$/.test(expiry)) return `${expiry} (Unix)`;
  const date = new Date(expiry);
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString(locale) : '—';
}

export function planSessionDelegation(permission: SessionPermission, requestedLimit: bigint, nowSeconds: bigint) {
  const remaining = permission.maxUsdcSpendLimit - permission.currentUsdcSpent;
  const hasHeadroom = permission.maxUsdcSpendLimit === 0n || remaining >= MIN_REMAINING_USDC_BASE_UNITS;
  const reuse = permission.exists && !permission.revoked && permission.validUntil > nowSeconds &&
    permission.maxUsdcSpendLimit === requestedLimit && hasHeadroom;
  return { reuse, validUntil: reuse ? permission.validUntil : nowSeconds + REGISTRATION_SECONDS };
}
