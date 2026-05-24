import { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import { ExpenseCard } from '../../src/components/ExpenseCard';
import { formatCurrency } from '../../src/utils/currency';
import { getCategoryLabel } from '../../src/constants/categories';
import type { ExpenseCategory } from '../../src/types';

const FILTER_CATEGORIES: { value: ExpenseCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Tutte' },
  { value: 'rent', label: 'Affitto' },
  { value: 'utilities', label: 'Bollette' },
  { value: 'groceries', label: 'Spesa' },
  { value: 'cleaning', label: 'Pulizie' },
  { value: 'internet', label: 'Internet' },
  { value: 'other', label: 'Altro' },
];

export default function ExpensesScreen() {
  const expenses = useExpenseStore((s) => s.expenses);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'all'>('all');

  const filtered = expenses.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || e.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="px-6 py-4 bg-white border-b border-slate-200 flex-row items-center justify-between">
        <Text className="text-xl font-bold text-slate-900">Spese</Text>
        <TouchableOpacity
          onPress={() => router.push('/expense/add')}
          activeOpacity={0.8}
          className="w-9 h-9 bg-indigo-500 rounded-xl items-center justify-center"
        >
          <Text className="text-white text-xl font-bold leading-none">+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View className="px-6 pt-4 pb-2">
          <View className="flex-row items-center bg-white border border-slate-200 rounded-2xl px-4 py-3 gap-3">
            <Text className="text-slate-400">🔍</Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Cerca spese..."
              placeholderTextColor="#94A3B8"
              className="flex-1 text-base text-slate-900"
            />
          </View>
        </View>

        {/* Category filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-6 py-2"
          contentContainerClassName="gap-2"
        >
          {FILTER_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.value}
              onPress={() => setCategoryFilter(cat.value)}
              activeOpacity={0.7}
              className={`px-4 py-2 rounded-xl border ${
                categoryFilter === cat.value
                  ? 'bg-indigo-500 border-indigo-500'
                  : 'bg-white border-slate-200'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  categoryFilter === cat.value ? 'text-white' : 'text-slate-600'
                }`}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Total */}
        <View className="mx-6 my-3 bg-slate-100 rounded-xl px-4 py-3 flex-row justify-between items-center">
          <Text className="text-slate-500 text-sm">Totale ({filtered.length} spese)</Text>
          <Text className="text-slate-900 font-bold text-lg">{formatCurrency(total)}</Text>
        </View>

        {/* List */}
        <View className="px-6 pb-24 gap-3">
          {filtered.length === 0 ? (
            <View className="items-center py-12">
              <Text className="text-4xl mb-4">🧾</Text>
              <Text className="text-slate-500 text-base">Nessuna spesa trovata</Text>
            </View>
          ) : (
            filtered.map((expense) => (
              <ExpenseCard
                key={expense.id}
                expense={expense}
                onPress={() => router.push(`/expense/${expense.id}`)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
