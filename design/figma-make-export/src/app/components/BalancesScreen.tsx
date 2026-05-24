import { useNavigate } from 'react-router';
import { ChevronLeft, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const balances = [
  {
    person: 'Sarah',
    avatar: 'S',
    amount: -22.50,
    status: 'owes',
    breakdown: [
      { expense: 'Groceries', amount: 28.50, date: 'May 24' },
      { expense: 'Internet Bill', amount: -20.00, date: 'May 23' },
      { expense: 'Cleaning Supplies', amount: 10.92, date: 'May 22' }
    ]
  },
  {
    person: 'Mike',
    avatar: 'M',
    amount: -12.75,
    status: 'owes',
    breakdown: [
      { expense: 'Groceries', amount: 28.50, date: 'May 24' },
      { expense: 'Internet Bill', amount: -20.00, date: 'May 23' },
      { expense: 'Cleaning Supplies', amount: -10.92, date: 'May 22' }
    ]
  }
];

export default function BalancesScreen() {
  const navigate = useNavigate();
  const totalOwed = balances.reduce((sum, b) => sum + Math.abs(b.amount), 0);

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
        <h1 className="text-xl flex-1">Balances</h1>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 px-6 py-8 rounded-b-[2rem] mb-6">
        <div className="text-center text-white">
          <p className="text-white/80 mb-2">You are owed</p>
          <h2 className="text-4xl mb-1">+${totalOwed.toFixed(2)}</h2>
          <p className="text-white/60 text-sm">Total from all roommates</p>
        </div>
      </div>

      <div className="flex-1 px-6 space-y-6">
        {/* Balances List */}
        {balances.map((balance, index) => (
          <div key={index} className="bg-card border border-border rounded-2xl overflow-hidden">
            {/* Person Header */}
            <div className="flex items-center justify-between p-4 bg-secondary/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg">
                  {balance.avatar}
                </div>
                <div>
                  <p className="mb-1">{balance.person}</p>
                  <p className="text-sm text-muted-foreground">
                    {balance.status === 'owes' ? 'Owes you' : 'You owe'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-2xl ${balance.status === 'owes' ? 'text-emerald-600' : 'text-orange-600'}`}>
                  ${Math.abs(balance.amount).toFixed(2)}
                </p>
              </div>
            </div>

            {/* Breakdown */}
            <div className="p-4 space-y-2">
              {balance.breakdown.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2">
                  <div className="flex-1">
                    <p className="text-sm">{item.expense}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <p className={`text-sm ${item.amount > 0 ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                    {item.amount > 0 ? '+' : ''}${item.amount.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Settle Button */}
            <div className="p-4 pt-0">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors">
                <DollarSign className="w-5 h-5" />
                <span>Request Settlement</span>
              </button>
            </div>
          </div>
        ))}

        {/* Tips */}
        <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm mb-1">Tip</p>
              <p className="text-xs text-muted-foreground">
                Balances update automatically when expenses are added or settled. Request settlements to remind roommates to pay their share.
              </p>
            </div>
          </div>
        </div>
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
          <button
            onClick={() => navigate('/expenses')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <TrendingDown className="w-6 h-6" />
            <span className="text-xs">Expenses</span>
          </button>
          <button
            onClick={() => navigate('/shared-list')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <TrendingDown className="w-6 h-6" />
            <span className="text-xs">List</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <TrendingDown className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
