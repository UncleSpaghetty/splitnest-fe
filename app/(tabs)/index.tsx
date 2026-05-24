import { ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useHouseholdStore } from '../../src/store/useHouseholdStore';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import { useAuthStore } from '../../src/store/useAuthStore';
import { ExpenseCard } from '../../src/components/ExpenseCard';
import { Avatar } from '../../src/components/Avatar';
import { COLORS } from '../../src/constants/colors';
import { formatCurrency, formatCurrencySigned } from '../../src/utils/currency';

export default function HomeDashboard() {
  const user = useAuthStore((s) => s.user);
  const household = useHouseholdStore((s) => s.activeHousehold);
  const expenses = useExpenseStore((s) => s.expenses);
  const recentExpenses = expenses.slice(0, 3);

  // Compute personal balance
  const myBalance = expenses.reduce((acc, exp) => {
    if (exp.paidByUserId === 'user-1') {
      // I paid, others owe me
      const othersShare = exp.shares
        .filter((s) => s.userId !== 'user-1')
        .reduce((sum, s) => sum + s.amountDue, 0);
      return acc + othersShare;
    } else {
      // Someone else paid, I owe my share
      const myShare = exp.shares.find((s) => s.userId === 'user-1');
      if (myShare && !myShare.isSettled) {
        return acc - myShare.amountDue;
      }
    }
    return acc;
  }, 0);

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          className="px-6 pt-6 pb-8 rounded-b-3xl"
        >
          <View className="flex-row items-center justify-between mb-6">
            <View>
              <Text className="text-white/70 text-sm">Bentornato,</Text>
              <Text className="text-white text-xl font-bold">{household?.name ?? 'La tua casa'}</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/premium/')}
              activeOpacity={0.8}
              className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center"
            >
              <Text className="text-lg">👑</Text>
            </TouchableOpacity>
          </View>

          {/* Balance Card */}
          <View className="bg-white/15 rounded-2xl p-5 border border-white/20">
            <Text className="text-white/70 text-sm mb-1">Il tuo saldo</Text>
            <Text className="text-white text-3xl font-bold mb-1">
              {formatCurrencySigned(myBalance)}
            </Text>
            <Text className="text-white/60 text-sm">
              {myBalance >= 0 ? 'Ti è dovuto' : 'Devi pagare'}
            </Text>
          </View>
        </LinearGradient>

        <View className="px-6 pt-6 pb-24 gap-6">
          {/* Quick Actions */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => router.push('/expense/add')}
              activeOpacity={0.8}
              className="flex-1 bg-indigo-500 rounded-2xl p-5 items-center gap-2"
            >
              <Text className="text-2xl">➕</Text>
              <Text className="text-white font-semibold text-sm">Aggiungi spesa</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/balances')}
              activeOpacity={0.8}
              className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 items-center gap-2"
            >
              <Text className="text-2xl">⚖️</Text>
              <Text className="text-slate-700 font-semibold text-sm">Saldi</Text>
            </TouchableOpacity>
          </View>

          {/* Recent Expenses */}
          <View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-slate-900 text-lg font-bold">Spese recenti</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/expenses')} activeOpacity={0.7}>
                <Text className="text-indigo-500 text-sm font-medium">Vedi tutte</Text>
              </TouchableOpacity>
            </View>
            <View className="gap-3">
              {recentExpenses.map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  expense={expense}
                  onPress={() => router.push(`/expense/${expense.id}`)}
                />
              ))}
            </View>
          </View>

          {/* Members */}
          <View>
            <Text className="text-slate-900 text-lg font-bold mb-3">Coinquilini</Text>
            <View className="gap-2">
              {household?.members.map((member) => (
                <View
                  key={member.userId}
                  className="flex-row items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl"
                >
                  <View className="flex-row items-center gap-3">
                    <Avatar name={member.fullName} size="md" />
                    <View>
                      <Text className="text-slate-900 font-medium">{member.fullName}</Text>
                      <Text className="text-xs text-slate-400 capitalize">{member.role}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
