import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Plus, Repeat, Crown, ToggleLeft, ToggleRight } from 'lucide-react';

const recurringPayments = [
  { id: 1, name: 'Rent', amount: 1200.00, frequency: 'Monthly', nextDate: 'Jun 1, 2026', active: true, paidBy: 'Sarah' },
  { id: 2, name: 'Internet', amount: 60.00, frequency: 'Monthly', nextDate: 'Jun 15, 2026', active: true, paidBy: 'You' },
  { id: 3, name: 'Electricity', amount: 120.00, frequency: 'Monthly', nextDate: 'Jun 20, 2026', active: true, paidBy: 'Mike' },
  { id: 4, name: 'Water Bill', amount: 45.00, frequency: 'Monthly', nextDate: 'Jun 5, 2026', active: false, paidBy: 'Sarah' }
];

export default function RecurringPaymentsScreen() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState(recurringPayments);
  const isPremium = false;

  const togglePayment = (id: number) => {
    setPayments(payments.map(p =>
      p.id === id ? { ...p, active: !p.active } : p
    ));
  };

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
        <h1 className="text-xl flex-1">Recurring Payments</h1>
        {!isPremium ? (
          <button
            onClick={() => navigate('/premium')}
            className="p-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-900/50 transition-colors"
          >
            <Crown className="w-5 h-5" />
          </button>
        ) : (
          <button className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        )}
      </div>

      {!isPremium && (
        <div className="mx-6 mt-6 mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
          <div className="flex items-start gap-3">
            <Crown className="w-6 h-6 shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg mb-1">Premium Feature</h3>
              <p className="text-white/90 text-sm mb-3">
                Upgrade to Premium for unlimited recurring payments
              </p>
              <button
                onClick={() => navigate('/premium')}
                className="px-4 py-2 bg-white text-orange-600 rounded-lg hover:bg-white/90 transition-colors text-sm"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 px-6 py-4">
        {/* Free Plan Limit */}
        {!isPremium && (
          <div className="mb-6 p-4 bg-secondary/50 rounded-xl">
            <p className="text-sm text-muted-foreground text-center">
              Free plan: 2 of 2 recurring payments used
            </p>
          </div>
        )}

        {/* Recurring Payments List */}
        <div className="space-y-3">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className={`bg-card border rounded-2xl overflow-hidden transition-all ${
                payment.active ? 'border-border' : 'border-border opacity-60'
              }`}
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Repeat className="w-4 h-4 text-muted-foreground" />
                      <h3>{payment.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {payment.frequency} · Paid by {payment.paidBy}
                    </p>
                  </div>
                  <button
                    onClick={() => togglePayment(payment.id)}
                    className="p-1 -mr-1"
                  >
                    {payment.active ? (
                      <ToggleRight className="w-8 h-8 text-primary" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-muted-foreground" />
                    )}
                  </button>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl">${payment.amount.toFixed(2)}</p>
                    {payment.active && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Next: {payment.nextDate}
                      </p>
                    )}
                  </div>
                  {payment.active && (
                    <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs rounded-full">
                      Active
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-xl">
          <p className="text-sm mb-1">How it works</p>
          <p className="text-xs text-muted-foreground">
            Active recurring payments are automatically added as expenses on their scheduled date. You'll receive a notification before each payment is created.
          </p>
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
            <Repeat className="w-6 h-6" />
            <span className="text-xs">Expenses</span>
          </button>
          <button
            onClick={() => navigate('/shared-list')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <Repeat className="w-6 h-6" />
            <span className="text-xs">List</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <Repeat className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
