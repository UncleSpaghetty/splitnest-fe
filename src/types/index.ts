export type UserRole = 'admin' | 'member';
export type MemberStatus = 'pending' | 'active' | 'removed' | 'left';
export type SplitType = 'equal' | 'custom_amount' | 'percentage' | 'weighted';
export type SettlementStatus = 'pending' | 'paid' | 'cancelled';
export type ExpenseCategory =
  | 'rent'
  | 'utilities'
  | 'internet'
  | 'groceries'
  | 'cleaning'
  | 'maintenance'
  | 'furniture'
  | 'subscriptions'
  | 'entertainment'
  | 'transport'
  | 'other';

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  isPremium: boolean;
}

export interface HouseholdMember {
  userId: string;
  fullName: string;
  avatarUrl?: string;
  role: UserRole;
  status: MemberStatus;
}

export interface Household {
  id: string;
  name: string;
  currency: string;
  members: HouseholdMember[];
  createdByUserId: string;
}

export interface ExpenseShare {
  userId: string;
  fullName: string;
  amountDue: number;
  percentage?: number;
  isSettled: boolean;
}

export interface Expense {
  id: string;
  householdId: string;
  paidByUserId: string;
  paidByName: string;
  title: string;
  description?: string;
  amount: number;
  category: ExpenseCategory;
  expenseDate: string;
  splitType: SplitType;
  shares: ExpenseShare[];
  attachmentUrl?: string;
  recurringPaymentId?: string;
  createdAt: string;
}

export interface Settlement {
  id: string;
  householdId: string;
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  amount: number;
  status: SettlementStatus;
  settledAt?: string;
  createdAt: string;
}

export interface RecurringPayment {
  id: string;
  householdId: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  frequency: 'weekly' | 'monthly' | 'bimonthly' | 'quarterly' | 'yearly';
  nextRunAt: string;
  paidByUserId: string;
  paidByName: string;
  splitType: SplitType;
  isActive: boolean;
}

export interface TodoItem {
  id: string;
  householdId: string;
  title: string;
  assignedToUserId?: string;
  assignedToName?: string;
  isCompleted: boolean;
  dueDate?: string;
  createdByName: string;
  createdAt: string;
}

export interface Balance {
  userId: string;
  fullName: string;
  netBalance: number;
  owes: { toUserId: string; toUserName: string; amount: number }[];
  isOwed: { fromUserId: string; fromUserName: string; amount: number }[];
}
