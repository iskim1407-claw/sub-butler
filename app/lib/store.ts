export interface Subscription {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: 'KRW' | 'USD';
  billingDay: number; // 1-31
  icon: string;
  color: string;
  weeklyUsage: number; // times per week
  active: boolean;
  createdAt: string;
  presetId?: string;
}

const STORAGE_KEY = 'sub-butler-subscriptions';

export function getSubscriptions(): Subscription[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function saveSubscriptions(subs: Subscription[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
}

export function addSubscription(sub: Omit<Subscription, 'id' | 'createdAt' | 'active'>): Subscription {
  const subs = getSubscriptions();
  const newSub: Subscription = { ...sub, id: crypto.randomUUID(), createdAt: new Date().toISOString(), active: true };
  subs.push(newSub);
  saveSubscriptions(subs);
  return newSub;
}

export function updateSubscription(id: string, updates: Partial<Subscription>) {
  const subs = getSubscriptions();
  const idx = subs.findIndex(s => s.id === id);
  if (idx !== -1) { subs[idx] = { ...subs[idx], ...updates }; saveSubscriptions(subs); }
  return subs;
}

export function deleteSubscription(id: string) {
  const subs = getSubscriptions().filter(s => s.id !== id);
  saveSubscriptions(subs);
  return subs;
}

export function getTotalMonthly(subs: Subscription[]): number {
  return subs.filter(s => s.active).reduce((sum, s) => sum + s.price, 0);
}

export function getCostPerUse(sub: Subscription): number | null {
  if (sub.weeklyUsage <= 0) return null;
  return Math.round(sub.price / (sub.weeklyUsage * 4.33));
}

export function getNextBillingDate(billingDay: number): Date {
  const now = new Date();
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), billingDay);
  if (thisMonth > now) return thisMonth;
  return new Date(now.getFullYear(), now.getMonth() + 1, billingDay);
}

export function getDaysUntilBilling(billingDay: number): number {
  const next = getNextBillingDate(billingDay);
  const now = new Date();
  return Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}
