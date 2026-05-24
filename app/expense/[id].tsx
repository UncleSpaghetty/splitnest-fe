import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import { Avatar } from '../../src/components/Avatar';
import { getCategoryEmoji, getCategoryLabel } from '../../src/constants/categories';
import { formatCurrency } from '../../src/utils/currency';
import { COLORS } from '../../src/constants/colors';

export default function ExpenseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const expenses = useExpenseStore((s) => s.expenses);
  const deleteExpense = useExpenseStore((s) => s.deleteExpense);
  const [showMenu, setShowMenu] = useState(false);

  const expense = expenses.find((e) => e.id === id);

  if (!expense) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center">
        <Text className="text-slate-500">Spesa non trovata</Text>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert('Elimina spesa', 'Sei sicuro di voler eliminare questa spesa?', [
      { text: 'Annulla', style: 'cancel' },
      {
        text: 'Elimina',
        style: 'destructive',
        onPress: () => {
          deleteExpense(expense.id);
          router.back();
        },
      },
    ]);
  };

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
        <Text className="flex-1 text-lg font-bold text-slate-900">Dettaglio spesa</Text>
        <TouchableOpacity
          onPress={() => setShowMenu(!showMenu)}
          activeOpacity={0.7}
          className="w-9 h-9 bg-slate-100 rounded-xl items-center justify-center"
        >
          <Text className="text-slate-600">•••</Text>
        </TouchableOpacity>
      </View>

      {showMenu && (
        <View className="absolute top-16 right-6 z-10 bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
          <TouchableOpacity
            onPress={() => {
              setShowMenu(false);
              router.push(`/expense/add?id=${expense.id}`);
            }}
            activeOpacity={0.7}
            className="flex-row items-center gap-3 px-5 py-4 border-b border-slate-100"
          >
            <Text>✏️</Text>
            <Text className="text-slate-800 font-medium">Modifica</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => { setShowMenu(false); handleDelete(); }}
            activeOpacity={0.7}
            className="flex-row items-center gap-3 px-5 py-4"
          >
            <Text>🗑️</Text>
            <Text className="text-red-500 font-medium">Elimina</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Amount Card */}
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          className="mx-6 mt-6 rounded-2xl p-6 items-center"
        >
          <View className="w-16 h-16 bg-white/20 rounded-2xl items-center justify-center mb-4">
            <Text className="text-3xl">{getCategoryEmoji(expense.category)}</Text>
          </View>
          <Text className="text-3xl font-bold text-white mb-1">{formatCurrency(expense.amount)}</Text>
          <Text className="text-white/80 text-base">{expense.title}</Text>
        </LinearGradient>

        <View className="px-6 pt-6 pb-24 gap-4">
          {/* Details */}
          <View className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {[
              { label: 'Pagato da', value: expense.paidByName },
              { label: 'Data', value: expense.expenseDate },
              { label: 'Categoria', value: getCategoryLabel(expense.category) },
              { label: 'Divisione', value: expense.splitType === 'equal' ? 'Uguale' : 'Personalizzata' },
            ].map((row, idx) => (
              <View
                key={row.label}
                className={`flex-row justify-between p-4 ${idx < 3 ? 'border-b border-slate-100' : ''}`}
              >
                <Text className="text-slate-500">{row.label}</Text>
                <Text className="text-slate-900 font-medium">{row.value}</Text>
              </View>
            ))}
          </View>

          {/* Shares */}
          <View>
            <Text className="text-slate-900 font-bold text-base mb-3">Quote</Text>
            <View className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              {expense.shares.map((share, idx) => (
                <View
                  key={share.userId}
                  className={`flex-row items-center p-4 ${idx < expense.shares.length - 1 ? 'border-b border-slate-100' : ''}`}
                >
                  <Avatar name={share.fullName} size="sm" />
                  <View className="flex-1 ml-3">
                    <Text className="text-slate-900 font-medium">{share.fullName}</Text>
                    {share.isSettled && (
                      <Text className="text-xs text-emerald-600">Saldato ✓</Text>
                    )}
                  </View>
                  <Text
                    className="text-base font-semibold"
                    style={{ color: share.isSettled ? COLORS.success : COLORS.foreground }}
                  >
                    {formatCurrency(share.amountDue)}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {expense.description && (
            <View className="bg-white border border-slate-200 rounded-2xl p-4">
              <Text className="text-xs text-slate-400 mb-1">Note</Text>
              <Text className="text-slate-800">{expense.description}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
