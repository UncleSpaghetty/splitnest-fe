import { create } from 'zustand';
import type { Expense, Settlement, RecurringPayment, TodoItem } from '../types';

interface ExpenseState {
  expenses: Expense[];
  settlements: Settlement[];
  recurringPayments: RecurringPayment[];
  todos: TodoItem[];
  addExpense: (expense: Expense) => void;
  updateExpense: (id: string, data: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  addSettlement: (settlement: Settlement) => void;
  addRecurringPayment: (payment: RecurringPayment) => void;
  toggleRecurringPayment: (id: string) => void;
  deleteRecurringPayment: (id: string) => void;
  addTodo: (todo: TodoItem) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const MOCK_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    householdId: 'house-1',
    paidByUserId: 'user-1',
    paidByName: 'Tu',
    title: 'Spesa supermercato',
    amount: 85.5,
    category: 'groceries',
    expenseDate: '2026-05-24',
    splitType: 'equal',
    shares: [
      { userId: 'user-1', fullName: 'Tu', amountDue: 28.5, isSettled: true },
      { userId: 'user-2', fullName: 'Marco', amountDue: 28.5, isSettled: false },
      { userId: 'user-3', fullName: 'Giulia', amountDue: 28.5, isSettled: false },
    ],
    createdAt: '2026-05-24T10:00:00Z',
  },
  {
    id: 'exp-2',
    householdId: 'house-1',
    paidByUserId: 'user-2',
    paidByName: 'Marco',
    title: 'Bolletta Internet',
    amount: 60.0,
    category: 'internet',
    expenseDate: '2026-05-23',
    splitType: 'equal',
    shares: [
      { userId: 'user-1', fullName: 'Tu', amountDue: 20.0, isSettled: false },
      { userId: 'user-2', fullName: 'Marco', amountDue: 20.0, isSettled: true },
      { userId: 'user-3', fullName: 'Giulia', amountDue: 20.0, isSettled: false },
    ],
    createdAt: '2026-05-23T14:00:00Z',
  },
  {
    id: 'exp-3',
    householdId: 'house-1',
    paidByUserId: 'user-3',
    paidByName: 'Giulia',
    title: 'Prodotti pulizia',
    amount: 32.75,
    category: 'cleaning',
    expenseDate: '2026-05-22',
    splitType: 'equal',
    shares: [
      { userId: 'user-1', fullName: 'Tu', amountDue: 10.92, isSettled: false },
      { userId: 'user-2', fullName: 'Marco', amountDue: 10.92, isSettled: false },
      { userId: 'user-3', fullName: 'Giulia', amountDue: 10.91, isSettled: true },
    ],
    createdAt: '2026-05-22T09:00:00Z',
  },
  {
    id: 'exp-4',
    householdId: 'house-1',
    paidByUserId: 'user-1',
    paidByName: 'Tu',
    title: 'Bolletta luce',
    amount: 120.0,
    category: 'utilities',
    expenseDate: '2026-05-20',
    splitType: 'equal',
    shares: [
      { userId: 'user-1', fullName: 'Tu', amountDue: 40.0, isSettled: true },
      { userId: 'user-2', fullName: 'Marco', amountDue: 40.0, isSettled: false },
      { userId: 'user-3', fullName: 'Giulia', amountDue: 40.0, isSettled: false },
    ],
    createdAt: '2026-05-20T08:00:00Z',
  },
];

const MOCK_RECURRING: RecurringPayment[] = [
  {
    id: 'rec-1',
    householdId: 'house-1',
    title: 'Affitto',
    amount: 1200.0,
    category: 'rent',
    frequency: 'monthly',
    nextRunAt: '2026-06-01',
    paidByUserId: 'user-2',
    paidByName: 'Marco',
    splitType: 'equal',
    isActive: true,
  },
  {
    id: 'rec-2',
    householdId: 'house-1',
    title: 'Internet',
    amount: 60.0,
    category: 'internet',
    frequency: 'monthly',
    nextRunAt: '2026-06-15',
    paidByUserId: 'user-1',
    paidByName: 'Tu',
    splitType: 'equal',
    isActive: true,
  },
  {
    id: 'rec-3',
    householdId: 'house-1',
    title: 'Bolletta acqua',
    amount: 45.0,
    category: 'utilities',
    frequency: 'monthly',
    nextRunAt: '2026-06-05',
    paidByUserId: 'user-3',
    paidByName: 'Giulia',
    splitType: 'equal',
    isActive: false,
  },
];

const MOCK_TODOS: TodoItem[] = [
  { id: 'todo-1', householdId: 'house-1', title: 'Comprare latte e uova', isCompleted: false, createdByName: 'Marco', createdAt: '2026-05-24T08:00:00Z' },
  { id: 'todo-2', householdId: 'house-1', title: 'Pagare bolletta internet', isCompleted: true, createdByName: 'Tu', createdAt: '2026-05-23T10:00:00Z' },
  { id: 'todo-3', householdId: 'house-1', title: 'Pulire la cucina', isCompleted: false, createdByName: 'Giulia', assignedToName: 'Marco', createdAt: '2026-05-22T12:00:00Z' },
  { id: 'todo-4', householdId: 'house-1', title: 'Comprare carta igienica', isCompleted: false, createdByName: 'Tu', createdAt: '2026-05-21T09:00:00Z' },
];

export const useExpenseStore = create<ExpenseState>((set) => ({
  expenses: MOCK_EXPENSES,
  settlements: [],
  recurringPayments: MOCK_RECURRING,
  todos: MOCK_TODOS,

  addExpense: (expense) =>
    set((state) => ({ expenses: [expense, ...state.expenses] })),
  updateExpense: (id, data) =>
    set((state) => ({
      expenses: state.expenses.map((e) => (e.id === id ? { ...e, ...data } : e)),
    })),
  deleteExpense: (id) =>
    set((state) => ({ expenses: state.expenses.filter((e) => e.id !== id) })),

  addSettlement: (settlement) =>
    set((state) => ({ settlements: [settlement, ...state.settlements] })),

  addRecurringPayment: (payment) =>
    set((state) => ({ recurringPayments: [...state.recurringPayments, payment] })),
  toggleRecurringPayment: (id) =>
    set((state) => ({
      recurringPayments: state.recurringPayments.map((p) =>
        p.id === id ? { ...p, isActive: !p.isActive } : p
      ),
    })),
  deleteRecurringPayment: (id) =>
    set((state) => ({
      recurringPayments: state.recurringPayments.filter((p) => p.id !== id),
    })),

  addTodo: (todo) =>
    set((state) => ({ todos: [todo, ...state.todos] })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)),
    })),
  deleteTodo: (id) =>
    set((state) => ({ todos: state.todos.filter((t) => t.id !== id) })),
}));
