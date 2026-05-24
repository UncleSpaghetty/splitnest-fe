import { ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import { getCategoryEmoji, getCategoryLabel } from '../../src/constants/categories';
import { formatCurrency } from '../../src/utils/currency';
import { COLORS } from '../../src/constants/colors';

const FREQ_LABELS: Record<string, string> = {
  weekly: 'Settimanale',
  monthly: 'Mensile',
  bimonthly: 'Bimestrale',
  quarterly: 'Trimestrale',
  yearly: 'Annuale',
};

export default function RecurringScreen() {
  const payments = useExpenseStore((s) => s.recurringPayments);
  const toggle = useExpenseStore((s) => s.toggleRecurringPayment);
  const isPremium = false;
  const freeLimit = 3;
  const usedFree = payments.filter((p) => p.isActive).length;

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center gap-3 px-6 py-4 bg-white border-b border-slate-200">
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          className="w-9 h-9 bg-slate-100 rounded-xl items-center justify-center"
        >
          <Text className="text-slate-600 text-lg">‹</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-lg font-bold text-slate-900">Pagamenti ricorrenti</Text>
        {isPremium ? (
          <TouchableOpacity
            activeOpacity={0.8}
            className="w-9 h-9 bg-indigo-500 rounded-xl items-center justify-center"
          >
            <Text className="text-white text-xl font-bold">+</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => router.push('/premium/')}
            activeOpacity={0.8}
            className="px-3 py-1.5 bg-amber-100 rounded-xl"
          >
            <Text className="text-amber-700 text-xs font-semibold">👑 Premium</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Premium banner */}
        {!isPremium && (
          <View className="mx-6 mt-6 mb-4 bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <View className="flex-row items-start gap-3">
              <Text className="text-2xl">👑</Text>
              <View className="flex-1">
                <Text className="text-amber-800 font-bold mb-1">Funzione Premium</Text>
                <Text className="text-amber-700 text-sm mb-3">
                  Passa a Premium per ricorrenze illimitate
                </Text>
                <TouchableOpacity
                  onPress={() => router.push('/premium/')}
                  activeOpacity={0.8}
                  className="bg-amber-500 rounded-xl px-4 py-2 self-start"
                >
                  <Text className="text-white font-semibold text-sm">Upgrade</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Free plan limit */}
        {!isPremium && (
          <View className="mx-6 mb-4 bg-slate-100 rounded-xl px-4 py-3">
            <Text className="text-slate-500 text-sm text-center">
              Piano free: {usedFree} di {freeLimit} pagamenti ricorrenti usati
            </Text>
          </View>
        )}

        {/* List */}
        <View className="px-6 pb-24 gap-3">
          {payments.map((payment) => (
            <View
              key={payment.id}
              className={`bg-white border rounded-2xl overflow-hidden ${
                payment.isActive ? 'border-slate-200' : 'border-slate-100 opacity-60'
              }`}
            >
              <View className="p-4">
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Text className="text-lg">{getCategoryEmoji(payment.category)}</Text>
                      <Text className="text-slate-900 font-semibold text-base">{payment.title}</Text>
                    </View>
                    <Text className="text-sm text-slate-400">
                      {FREQ_LABELS[payment.frequency] ?? payment.frequency} · Paga {payment.paidByName}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggle(payment.id)}
                    activeOpacity={0.7}
                    className={`w-12 h-7 rounded-full items-center justify-end pr-1 ${
                      payment.isActive ? 'bg-indigo-500' : 'bg-slate-200'
                    }`}
                    style={{ flexDirection: 'row' }}
                  >
                    <View className="w-5 h-5 bg-white rounded-full shadow-sm" />
                  </TouchableOpacity>
                </View>

                <View className="flex-row items-end justify-between">
                  <View>
                    <Text className="text-2xl font-bold text-slate-900">
                      {formatCurrency(payment.amount)}
                    </Text>
                    {payment.isActive && (
                      <Text className="text-xs text-slate-400 mt-1">
                        Prossima: {payment.nextRunAt}
                      </Text>
                    )}
                  </View>
                  {payment.isActive && (
                    <View className="px-3 py-1 bg-emerald-100 rounded-xl">
                      <Text className="text-emerald-700 text-xs font-medium">Attivo</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
