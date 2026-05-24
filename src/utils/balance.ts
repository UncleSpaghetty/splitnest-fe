import type { Expense, Balance } from '../types';

export function calculateBalances(expenses: Expense[], currentUserId: string): Balance[] {
  const net: Record<string, number> = {};

  for (const expense of expenses) {
    const payerId = expense.paidByUserId;
    for (const share of expense.shares) {
      if (share.userId === payerId) continue;
      net[share.userId] = (net[share.userId] ?? 0) - share.amountDue;
      net[payerId] = (net[payerId] ?? 0) + share.amountDue;
    }
  }

  return Object.entries(net).map(([userId, netBalance]) => ({
    userId,
    fullName: userId,
    netBalance,
    owes: [],
    isOwed: [],
  }));
}
