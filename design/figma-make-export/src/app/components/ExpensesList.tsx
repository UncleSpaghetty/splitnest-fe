import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Plus, Receipt, Filter, Search } from 'lucide-react';

const expenses = [
  { id: 1, name: 'Groceries', amount: 85.50, paidBy: 'You', date: 'May 24, 2026', category: 'Food', split: 3 },
  { id: 2, name: 'Internet Bill', amount: 60.00, paidBy: 'Sarah', date: 'May 23, 2026', category: 'Utilities', split: 3 },
  { id: 3, name: 'Cleaning Supplies', amount: 32.75, paidBy: 'Mike', date: 'May 22, 2026', category: 'Household', split: 3 },
  { id: 4, name: 'Movie Night', amount: 45.00, paidBy: 'You', date: 'May 21, 2026', category: 'Entertainment', split: 3 },
  { id: 5, name: 'Electricity Bill', amount: 120.00, paidBy: 'Sarah', date: 'May 20, 2026', category: 'Utilities', split: 3 }
];

export default function ExpensesList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
        <button
          onClick={() => navigate('/home')}
          className="p-2 -ml-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl flex-1">Expenses</h1>
        <button
          onClick={() => navigate('/expenses/add')}
          className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Search and Filter */}
      <div className="px-6 py-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search expenses..."
            className="w-full pl-12 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
          <Filter className="w-4 h-4" />
          <span className="text-sm">Filter</span>
        </button>
      </div>

      {/* Total */}
      <div className="px-6 py-4 bg-secondary/50">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Total Expenses</span>
          <span className="text-2xl">$343.25</span>
        </div>
      </div>

      {/* Expenses List */}
      <div className="flex-1 px-6 py-4 space-y-3">
        {expenses.map((expense) => (
          <button
            key={expense.id}
            onClick={() => navigate(`/expenses/${expense.id}`)}
            className="w-full flex items-start gap-4 p-4 bg-card border border-border rounded-xl hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-secondary rounded-xl shrink-0">
              <Receipt className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="mb-1 truncate">{expense.name}</p>
              <p className="text-sm text-muted-foreground mb-1">
                Paid by {expense.paidBy}
              </p>
              <p className="text-xs text-muted-foreground">
                {expense.date} · Split {expense.split} ways
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-lg mb-1">${expense.amount.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">{expense.category}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => navigate('/home')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-muted-foreground" />
            </div>
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <Receipt className="w-6 h-6" />
            <span className="text-xs">Expenses</span>
          </button>
          <button
            onClick={() => navigate('/shared-list')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <Receipt className="w-6 h-6" />
            <span className="text-xs">List</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <Receipt className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
