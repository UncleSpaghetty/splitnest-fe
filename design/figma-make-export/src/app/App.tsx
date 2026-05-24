import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import OnboardingScreen from './components/OnboardingScreen';
import CreateHouseScreen from './components/CreateHouseScreen';
import InviteRoommatesScreen from './components/InviteRoommatesScreen';
import HomeDashboard from './components/HomeDashboard';
import ExpensesList from './components/ExpensesList';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseDetail from './components/ExpenseDetail';
import BalancesScreen from './components/BalancesScreen';
import RecurringPaymentsScreen from './components/RecurringPaymentsScreen';
import SharedListScreen from './components/SharedListScreen';
import SettingsScreen from './components/SettingsScreen';
import PremiumPaywall from './components/PremiumPaywall';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/create-house" element={<CreateHouseScreen />} />
          <Route path="/invite-roommates" element={<InviteRoommatesScreen />} />
          <Route path="/home" element={<HomeDashboard />} />
          <Route path="/expenses" element={<ExpensesList />} />
          <Route path="/expenses/add" element={<AddExpenseForm />} />
          <Route path="/expenses/:id" element={<ExpenseDetail />} />
          <Route path="/balances" element={<BalancesScreen />} />
          <Route path="/recurring" element={<RecurringPaymentsScreen />} />
          <Route path="/shared-list" element={<SharedListScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/premium" element={<PremiumPaywall />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
