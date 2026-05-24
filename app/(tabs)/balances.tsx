import { ScrollView, View, Text, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import { useHouseholdStore } from '../../src/store/useHouseholdStore';
import { formatCurrency } from '../../src/utils/currency';
import { Avatar } from '../../src/components/Avatar';
import { COLORS } from '../../src/constants/colors';

const CURRENT_USER_ID = 'user-1';

interface MemberBalance {
  userId: string;
  name: string;
  net: number; // positive = they owe me, negative = I owe them
}

export default function BalancesScreen() {
  const expenses = useExpenseStore((s) => s.expenses);
  const household = useHouseholdStore((s) => s.activeHousehold);

  // Compute balances between current user and each other member
  const memberMap: Record<string, { name: string; net: number }> = {};

  for (const expense of expenses) {
    if (expense.paidByUserId === CURRENT_USER_ID) {
      // I paid — others owe me their share
      for (const share of expense.shares) {
        if (share.userId === CURRENT_USER_ID) continue;
        if (!memberMap[share.userId]) {
          memberMap[share.userId] = { name: share.fullName, net: 0 };
        }
        if (!share.isSettled) {
          memberMap[share.userId].net += share.amountDue;
        }
      }
    } else {
      // Someone else paid — I owe them my share
      const myShare = expense.shares.find((s) => s.userId === CURRENT_USER_ID);
      if (myShare && !myShare.isSettled) {
        const payerId = expense.paidByUserId;
        if (!memberMap[payerId]) {
          memberMap[payerId] = { name: expense.paidByName, net: 0 };
        }
        memberMap[payerId].net -= myShare.amountDue;
      }
    }
  }

  const balances: MemberBalance[] = Object.entries(memberMap).map(([userId, data]) => ({
    userId,
    name: data.name,
    net: data.net,
  }));

  const totalOwed = balances.filter((b) => b.net > 0).reduce((sum, b) => sum + b.net, 0);
  const totalOwing = balances.filter((b) => b.net < 0).reduce((sum, b) => sum + Math.abs(b.net), 0);

  const handleSettle = (member: MemberBalance) => {
    Alert.alert(
      'Segna come pagato',
      `Sei sicuro di voler segnare il rimborso con ${member.name} come pagato?`,
      [
        { text: 'Annulla', style: 'cancel' },
        { text: 'Conferma', style: 'default' },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <LinearGradient
        colors={[COLORS.gradientGreenStart, COLORS.gradientGreenEnd]}
        className="px-6 pt-6 pb-8 rounded-b-3xl"
      >
        <Text className="text-xl font-bold text-white mb-6">Saldi</Text>
        <View className="flex-row gap-3">
          <View className="flex-1 bg-white/15 rounded-2xl p-4 border border-white/20">
            <Text className="text-white/70 text-xs mb-1">Ti è dovuto</Text>
            <Text className="text-white text-xl font-bold">+{formatCurrency(totalOwed)}</Text>
          </View>
          <View className="flex-1 bg-white/15 rounded-2xl p-4 border border-white/20">
            <Text className="text-white/70 text-xs mb-1">Devi pagare</Text>
            <Text className="text-white text-xl font-bold">-{formatCurrency(totalOwing)}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
        {balances.length === 0 ? (
          <View className="items-center py-12">
            <Text className="text-5xl mb-4">✅</Text>
            <Text className="text-slate-700 font-semibold text-lg">Tutto in pareggio!</Text>
            <Text className="text-slate-400 text-sm mt-1">Nessun debito pendente</Text>
          </View>
        ) : (
          <View className="gap-4 pb-24">
            {balances.map((balance) => (
              <View
                key={balance.userId}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
              >
                {/* Person row */}
                <View className="flex-row items-center justify-between p-4 bg-slate-50">
                  <View className="flex-row items-center gap-3">
                    <Avatar name={balance.name} size="lg" />
                    <View>
                      <Text className="text-slate-900 font-semibold">{balance.name}</Text>
                      <Text className="text-xs text-slate-400">
                        {balance.net > 0 ? 'Ti deve' : 'Tu devi a'}
                      </Text>
                    </View>
                  </View>
                  <Text
                    className="text-2xl font-bold"
                    style={{ color: balance.net > 0 ? COLORS.success : COLORS.danger }}
                  >
                    {balance.net > 0 ? '+' : '-'}{formatCurrency(Math.abs(balance.net))}
                  </Text>
                </View>

                {/* Settle button */}
                <View className="p-4">
                  <TouchableOpacity
                    onPress={() => handleSettle(balance)}
                    activeOpacity={0.8}
                    className="w-full bg-indigo-500 rounded-xl py-3 items-center"
                  >
                    <Text className="text-white font-semibold text-sm">
                      {balance.net > 0 ? '💸 Richiedi rimborso' : '💳 Segna come pagato'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
