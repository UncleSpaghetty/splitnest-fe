import { useNavigate } from 'react-router';
import { X, Crown, Check, Zap, BarChart3, Repeat, ScanLine } from 'lucide-react';

const features = [
  { icon: Zap, text: 'Ad-free experience' },
  { icon: Repeat, text: 'Unlimited recurring payments' },
  { icon: BarChart3, text: 'Advanced reports and insights' },
  { icon: ScanLine, text: 'OCR receipt scanning' },
  { icon: Crown, text: 'Priority customer support' },
  { icon: Check, text: 'Custom expense categories' }
];

const plans = [
  {
    name: 'Monthly',
    price: '4.99',
    period: 'month',
    savings: null
  },
  {
    name: 'Yearly',
    price: '39.99',
    period: 'year',
    savings: 'Save 33%',
    popular: true
  }
];

export default function PremiumPaywall() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="w-10" />
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-yellow-500" />
          <h1 className="text-lg">Premium</h1>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Hero */}
      <div className="px-6 py-8 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-gradient-to-br from-yellow-400 to-orange-500 mb-6 shadow-2xl">
          <Crown className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-3xl mb-3">Upgrade to Premium</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Get the most out of SplitNest with exclusive features and unlimited access
        </p>
      </div>

      <div className="flex-1 px-6 pb-6 space-y-8 overflow-y-auto">
        {/* Features */}
        <div className="space-y-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 text-white shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <p>{feature.text}</p>
              </div>
            );
          })}
        </div>

        {/* Plans */}
        <div>
          <h3 className="text-lg mb-4 text-center">Choose Your Plan</h3>
          <div className="space-y-3">
            {plans.map((plan, index) => (
              <button
                key={index}
                className={`w-full p-6 rounded-2xl border-2 transition-all ${
                  plan.popular
                    ? 'border-primary bg-primary/5 shadow-lg scale-105'
                    : 'border-border bg-card hover:bg-secondary/50'
                }`}
              >
                {plan.popular && (
                  <div className="flex justify-center mb-3">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <h4 className="text-lg mb-1">{plan.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      ${plan.price} / {plan.period}
                    </p>
                  </div>
                  {plan.savings && (
                    <div className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm rounded-lg">
                      {plan.savings}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Trust */}
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            ✓ Cancel anytime · No commitments
          </p>
          <p className="text-sm text-muted-foreground">
            ✓ 7-day free trial for new users
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-8 pt-4 border-t border-border bg-card space-y-3">
        <button className="w-full px-6 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl hover:from-yellow-500 hover:to-orange-600 transition-all shadow-lg">
          Start Free Trial
        </button>
        <button
          onClick={() => navigate(-1)}
          className="w-full px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          Maybe Later
        </button>
        <p className="text-xs text-muted-foreground text-center max-w-sm mx-auto">
          By continuing, you agree to our subscription terms. You'll be charged after the trial period ends.
        </p>
      </div>
    </div>
  );
}
