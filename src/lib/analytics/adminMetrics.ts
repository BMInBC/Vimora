import type { LocalHistoryRecord, UserProfile } from '../types';

export const PRO_MONTHLY_PRICE_NGN = 4500;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export interface AdminMarketingMetrics {
  weeklyExportsPerActiveUser: number;
  weeklySuccessfulExports: number;
  weeklyActiveUsers: number;
  activationRatePercent: number;
  activatedUsersCount: number;
  totalAccounts: number;
  freeToProRatePercent: number;
  proUsersCount: number;
  eligibleUsersForConversion: number;
  mrrNgn: number;
  nrrPercent: number;
  monthlyChurnPercent: number;
  churnedLicensesCount: number;
}

export function computeAdminMarketingMetrics(
  users: UserProfile[],
  allHistoryRecords: LocalHistoryRecord[],
  nowMs = Date.now()
): AdminMarketingMetrics {
  const totalAccounts = users.length;
  const weekCutoff = nowMs - SEVEN_DAYS_MS;

  // 1. Weekly Successful Local Exports per Active User
  const weeklySuccessfulRecords = allHistoryRecords.filter(
    (r) => r.status === 'completed' && r.timestamp >= weekCutoff
  );
  const weeklySuccessfulExports = weeklySuccessfulRecords.length;

  const activeUserIds = new Set<string>();
  for (const rec of weeklySuccessfulRecords) {
    activeUserIds.add(rec.userId || 'guest');
  }
  for (const u of users) {
    const lastActive = Date.parse(u.lastActiveAt || u.lastLoginAt || '');
    if (!isNaN(lastActive) && lastActive >= weekCutoff) {
      activeUserIds.add(u.uid);
    }
  }
  const weeklyActiveUsers = activeUserIds.size;
  const weeklyExportsPerActiveUser =
    weeklyActiveUsers > 0
      ? Number((weeklySuccessfulExports / weeklyActiveUsers).toFixed(1))
      : 0;

  // 2. Activation Rate (% of accounts with >= 1 successful export)
  const usersWithSuccess = new Set<string>();
  for (const rec of allHistoryRecords) {
    if (rec.status === 'completed' && rec.userId) {
      usersWithSuccess.add(rec.userId);
    }
  }
  const activatedUsersCount = users.filter((u) => usersWithSuccess.has(u.uid)).length;
  const activationRatePercent =
    totalAccounts > 0
      ? Number(((activatedUsersCount / totalAccounts) * 100).toFixed(1))
      : 0;

  // 3. Free-to-Pro Conversion Rate (exclude admin accounts when non-admin users exist)
  const nonAdminUsers = users.filter((u) => u.role !== 'admin');
  const conversionPool = nonAdminUsers.length > 0 ? nonAdminUsers : users;
  const proInPool = conversionPool.filter((u) => u.plan === 'pro').length;
  const freeToProRatePercent =
    conversionPool.length > 0
      ? Number(((proInPool / conversionPool.length) * 100).toFixed(1))
      : 0;

  // 4. MRR, Monthly Churn & Net Revenue Retention (NRR)
  const activeProCount = conversionPool.filter(
    (u) => u.plan === 'pro' && u.licenceStatus !== 'revoked' && u.licenceStatus !== 'expired'
  ).length;
  const churnedLicensesCount = conversionPool.filter(
    (u) => u.licenceStatus === 'expired' || u.licenceStatus === 'revoked'
  ).length;

  const mrrNgn = activeProCount * PRO_MONTHLY_PRICE_NGN;
  const startingProBase = activeProCount + churnedLicensesCount;
  const monthlyChurnPercent =
    startingProBase > 0
      ? Number(((churnedLicensesCount / startingProBase) * 100).toFixed(1))
      : 0;
  const nrrPercent =
    startingProBase > 0
      ? Number((((startingProBase - churnedLicensesCount) / startingProBase) * 100).toFixed(1))
      : 100;

  return {
    weeklyExportsPerActiveUser,
    weeklySuccessfulExports,
    weeklyActiveUsers,
    activationRatePercent,
    activatedUsersCount,
    totalAccounts,
    freeToProRatePercent,
    proUsersCount: proInPool,
    eligibleUsersForConversion: conversionPool.length,
    mrrNgn,
    nrrPercent,
    monthlyChurnPercent,
    churnedLicensesCount,
  };
}

export function collectAllLocalHistoryRecords(): LocalHistoryRecord[] {
  if (typeof window === 'undefined') return [];
  const combined: LocalHistoryRecord[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('vimora_conversion_history_')) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          combined.push(...parsed);
        }
      }
    }
  } catch {}
  return combined;
}
