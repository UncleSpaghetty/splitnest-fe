import { TouchableOpacity, View, Text } from 'react-native';
import type { Expense } from '../types';
import { getCategoryEmoji } from '../constants/categories';
import { formatCurrency } from '../utils/currency';

interface ExpenseCardProps {
  expense: Expense;
  onPress: () => void;
}

export function ExpenseCard({ expense, onPress }: ExpenseCardProps) {
  const emoji = getCategoryEmoji(expense.category);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="flex-row items-center gap-3 p-4 bg-white border border-slate-200 rounded-2xl"
    >
      <View className="w-12 h-12 bg-slate-100 rounded-xl items-center justify-center">
        <Text className="text-2xl">{emoji}</Text>
      </View>
      <View className="flex-1 min-w-0">
        <Text className="text-slate-900 font-medium mb-0.5" numberOfLines={1}>
          {expense.title}
        </Text>
        <Text className="text-sm text-slate-500">
          Pagato da {expense.paidByName}
        </Text>
        <Text className="text-xs text-slate-400 mt-0.5">{expense.expenseDate}</Text>
      </View>
      <View className="items-end">
        <Text className="text-base font-semibold text-slate-900">
          {formatCurrency(expense.amount)}
        </Text>
        <Text className="text-xs text-slate-400 mt-0.5">
          ÷ {expense.shares.length}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
