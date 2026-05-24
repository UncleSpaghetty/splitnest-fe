import { useNavigate } from 'react-router';
import { Plus, Receipt, Users, TrendingUp, List, Settings, Crown } from 'lucide-react';

const recentExpenses = [
  { id: 1, name: 'Groceries', amount: 85.50, paidBy: 'You', date: '2 hours ago', category: 'Food' },
  { id: 2, name: 'Internet Bill', amount: 60.00, paidBy: 'Sarah', date: 'Yesterday', category: 'Utilities' },
  { id: 3, name: 'Cleaning Supplies', amount: 32.75, paidBy: 'Mike', date: '2 days ago', category: 'Household' }
];

const roommates = [
  { name: 'You', balance: 45.25, status: 'owed' },
  { name: 'Sarah', balance: -22.50, status: 'owes' },
  { name: 'Mike', balance: -12.75, status: 'owes' }
];

export default function HomeDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 px-6 pt-12 pb-8 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-white/80 text-sm mb-1">Welcome back</p>
            <h1 className="text-2xl text-white">Sunset Apartment</h1>
          </div>
          <button
            onClick={() => navigate('/premium')}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors"
          >
            <Crown className="w-6 h-6 text-yellow-300" />
          </button>
        </div>

        {/* Balance Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <p className="text-white/80 text-sm mb-2">Your Balance</p>
          <p className="text-3xl text-white mb-1">+$45.25</p>
          <p className="text-white/60 text-sm">You are owed</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/expenses/add')}
            className="flex flex-col items-center gap-3 p-6 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Plus className="w-6 h-6" />
            <span className="text-sm">Add Expense</span>
          </button>
          <button
            onClick={() => navigate('/balances')}
            className="flex flex-col items-center gap-3 p-6 bg-secondary text-secondary-foreground rounded-2xl hover:bg-secondary/80 transition-colors"
          >
            <TrendingUp className="w-6 h-6" />
            <span className="text-sm">Balances</span>
          </button>
        </div>

        {/* Recent Expenses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg">Recent Expenses</h2>
            <button
              onClick={() => navigate('/expenses')}
              className="text-sm text-primary hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentExpenses.map((expense) => (
              <button
                key={expense.id}
                onClick={() => navigate(`/expenses/${expense.id}`)}
                className="w-full flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-secondary rounded-xl">
                  <Receipt className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="flex-1 text-left">
                  <p className="mb-1">{expense.name}</p>
                  <p className="text-sm text-muted-foreground">{expense.paidBy} · {expense.date}</p>
                </div>
                <p className="text-lg">${expense.amount.toFixed(2)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Roommates */}
        <div>
          <h2 className="text-lg mb-4">Roommates</h2>
          <div className="space-y-2">
            {roommates.map((roommate, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    {roommate.name[0]}
                  </div>
                  <span>{roommate.name}</span>
                </div>
                <div className="text-right">
                  <p className={roommate.status === 'owed' ? 'text-emerald-600' : 'text-orange-600'}>
                    {roommate.status === 'owed' ? '+' : '-'}${Math.abs(roommate.balance).toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {roommate.status === 'owed' ? 'owes you' : 'you owe'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-primary" />
            </div>
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => navigate('/expenses')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <Receipt className="w-6 h-6" />
            <span className="text-xs">Expenses</span>
          </button>
          <button
            onClick={() => navigate('/shared-list')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <List className="w-6 h-6" />
            <span className="text-xs">List</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
