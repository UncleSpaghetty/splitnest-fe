import { useNavigate } from 'react-router';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Users,
  Bell,
  Lock,
  CreditCard,
  FileText,
  HelpCircle,
  LogOut,
  Crown,
  Repeat
} from 'lucide-react';

const settingsSections = [
  {
    title: 'House',
    items: [
      { icon: Home, label: 'House Details', subtitle: 'Sunset Apartment' },
      { icon: Users, label: 'Manage Roommates', subtitle: '3 members' }
    ]
  },
  {
    title: 'Preferences',
    items: [
      { icon: Bell, label: 'Notifications', subtitle: 'All enabled' },
      { icon: Repeat, label: 'Recurring Payments', action: '/recurring' }
    ]
  },
  {
    title: 'Premium',
    items: [
      { icon: Crown, label: 'Upgrade to Premium', highlight: true, action: '/premium' }
    ]
  },
  {
    title: 'Account',
    items: [
      { icon: Lock, label: 'Privacy & Security' },
      { icon: CreditCard, label: 'Payment Methods' },
      { icon: FileText, label: 'Terms & Policies' },
      { icon: HelpCircle, label: 'Help & Support' }
    ]
  }
];

export default function SettingsScreen() {
  const navigate = useNavigate();

  const handleItemClick = (action?: string) => {
    if (action) {
      navigate(action);
    }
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
        <h1 className="text-xl flex-1">Settings</h1>
      </div>

      {/* Profile Card */}
      <div className="mx-6 mt-6 mb-4 p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
            Y
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-1">You</h2>
            <p className="text-white/80 text-sm">you@email.com</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 space-y-6 overflow-y-auto pb-6">
        {settingsSections.map((section, sectionIdx) => (
          <div key={sectionIdx}>
            <h2 className="text-sm text-muted-foreground mb-3 px-2">{section.title}</h2>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              {section.items.map((item, itemIdx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIdx}
                    onClick={() => handleItemClick(item.action)}
                    className={`w-full flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors ${
                      itemIdx !== section.items.length - 1 ? 'border-b border-border' : ''
                    } ${item.highlight ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}`}
                  >
                    <div className={`p-2 rounded-lg ${
                      item.highlight
                        ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white'
                        : 'bg-secondary'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className={item.highlight ? 'text-yellow-600 dark:text-yellow-400' : ''}>
                        {item.label}
                      </p>
                      {item.subtitle && (
                        <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 p-4 bg-card border border-border rounded-2xl text-destructive hover:bg-destructive/10 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </button>

        {/* Version */}
        <p className="text-center text-sm text-muted-foreground">
          SplitNest v1.0.0
        </p>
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
            <FileText className="w-6 h-6" />
            <span className="text-xs">Expenses</span>
          </button>
          <button
            onClick={() => navigate('/shared-list')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <FileText className="w-6 h-6" />
            <span className="text-xs">List</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <FileText className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
