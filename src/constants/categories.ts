import type { ExpenseCategory } from '../types';

export const CATEGORIES: { value: ExpenseCategory; label: string; emoji: string }[] = [
  { value: 'rent', label: 'Rent', emoji: '🏠' },
  { value: 'utilities', label: 'Utilities', emoji: '💡' },
  { value: 'internet', label: 'Internet', emoji: '📡' },
  { value: 'groceries', label: 'Groceries', emoji: '🛒' },
  { value: 'cleaning', label: 'Cleaning', emoji: '🧹' },
  { value: 'maintenance', label: 'Maintenance', emoji: '🔧' },
  { value: 'furniture', label: 'Furniture', emoji: '🛋️' },
  { value: 'subscriptions', label: 'Subscriptions', emoji: '📱' },
  { value: 'entertainment', label: 'Entertainment', emoji: '🎬' },
  { value: 'transport', label: 'Transport', emoji: '🚗' },
  { value: 'other', label: 'Other', emoji: '📦' },
];

export const getCategoryLabel = (value: ExpenseCategory): string =>
  CATEGORIES.find((c) => c.value === value)?.label ?? 'Other';

export const getCategoryEmoji = (value: ExpenseCategory): string =>
  CATEGORIES.find((c) => c.value === value)?.emoji ?? '📦';
