import { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import { useHouseholdStore } from '../../src/store/useHouseholdStore';
import { CATEGORIES } from '../../src/constants/categories';
import type { Expense, ExpenseCategory, SplitType } from '../../src/types';

const CURRENT_USER_ID = 'user-1';

export default function AddExpenseScreen() {
  const addExpense = useExpenseStore((s) => s.addExpense);
  const household = useHouseholdStore((s) => s.activeHousehold);
  const members = household?.members.filter((m) => m.status === 'active') ?? [];

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('groceries');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paidByUserId, setPaidByUserId] = useState(CURRENT_USER_ID);
  const [splitType, setSplitType] = useState<SplitType>('equal');
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>(
    members.map((m) => m.userId)
  );
  const [note, setNote] = useState('');

  const toggleMember = (userId: string) => {
    setSelectedMemberIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleSave = () => {
    if (!title.trim() || !amount || selectedMemberIds.length === 0) return;

    const totalAmount = parseFloat(amount);
    if (isNaN(totalAmount) || totalAmount <= 0) return;

    const selectedMembers = members.filter((m) => selectedMemberIds.includes(m.userId));
    const shareAmount = totalAmount / selectedMembers.length;

    const expense: Expense = {
      id: `exp-${Date.now()}`,
      householdId: household?.id ?? 'house-1',
      paidByUserId,
      paidByName: members.find((m) => m.userId === paidByUserId)?.fullName ?? 'Tu',
      title: title.trim(),
      description: note.trim() || undefined,
      amount: totalAmount,
      category,
      expenseDate: date,
      splitType,
      shares: selectedMembers.map((m) => ({
        userId: m.userId,
        fullName: m.fullName,
        amountDue: parseFloat(shareAmount.toFixed(2)),
        isSettled: m.userId === paidByUserId,
      })),
      createdAt: new Date().toISOString(),
    };

    addExpense(expense);
    router.back();
  };

  const isValid = title.trim() && amount && parseFloat(amount) > 0 && selectedMemberIds.length > 0;

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center gap-3 px-6 py-4 border-b border-slate-200">
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          className="w-9 h-9 bg-slate-100 rounded-xl items-center justify-center"
        >
          <Text className="text-slate-600 text-lg">✕</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-lg font-bold text-slate-900">Aggiungi spesa</Text>
        <TouchableOpacity
          onPress={handleSave}
          disabled={!isValid}
          activeOpacity={0.8}
          className={`px-4 py-2 rounded-xl ${isValid ? 'bg-indigo-500' : 'bg-indigo-200'}`}
        >
          <Text className="text-white font-semibold text-sm">Salva</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View className="px-6 py-6 gap-6">
          {/* Amount */}
          <View className="items-center">
            <Text className="text-sm text-slate-400 mb-2">{household?.currency ?? '€'}</Text>
            <TextInput
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor="#CBD5E1"
              keyboardType="decimal-pad"
              className="text-5xl font-bold text-slate-900 text-center w-full"
            />
          </View>

          {/* Title */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Descrizione</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Per cosa è questa spesa?"
              placeholderTextColor="#94A3B8"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-base text-slate-900"
            />
          </View>

          {/* Category */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Categoria</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.value}
                  onPress={() => setCategory(cat.value)}
                  activeOpacity={0.7}
                  className={`flex-row items-center gap-2 px-4 py-3 rounded-xl border ${
                    category === cat.value
                      ? 'bg-indigo-500 border-indigo-500'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <Text className="text-base">{cat.emoji}</Text>
                  <Text className={`text-sm font-medium ${category === cat.value ? 'text-white' : 'text-slate-600'}`}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Paid by */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Pagato da</Text>
            <View className="gap-2">
              {members.map((member) => (
                <TouchableOpacity
                  key={member.userId}
                  onPress={() => setPaidByUserId(member.userId)}
                  activeOpacity={0.7}
                  className={`flex-row items-center justify-between px-4 py-3 rounded-2xl border ${
                    paidByUserId === member.userId
                      ? 'bg-indigo-500 border-indigo-500'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <View className="flex-row items-center gap-3">
                    <View className="w-8 h-8 bg-white/20 rounded-full items-center justify-center">
                      <Text className={`font-bold ${paidByUserId === member.userId ? 'text-white' : 'text-indigo-500'}`}>
                        {member.fullName.charAt(0)}
                      </Text>
                    </View>
                    <Text className={`font-medium ${paidByUserId === member.userId ? 'text-white' : 'text-slate-800'}`}>
                      {member.fullName}
                    </Text>
                  </View>
                  {paidByUserId === member.userId && (
                    <Text className="text-white">✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Split type */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Divisione</Text>
            <View className="flex-row gap-2">
              {([
                { value: 'equal', label: 'Uguale' },
                { value: 'custom_amount', label: 'Personalizzata' },
              ] as const).map((type) => (
                <TouchableOpacity
                  key={type.value}
                  onPress={() => setSplitType(type.value)}
                  activeOpacity={0.7}
                  className={`flex-1 py-3 rounded-xl border items-center ${
                    splitType === type.value
                      ? 'bg-indigo-500 border-indigo-500'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <Text className={`text-sm font-medium ${splitType === type.value ? 'text-white' : 'text-slate-600'}`}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Participants */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Partecipanti</Text>
            <View className="gap-2">
              {members.map((member) => {
                const selected = selectedMemberIds.includes(member.userId);
                return (
                  <TouchableOpacity
                    key={member.userId}
                    onPress={() => toggleMember(member.userId)}
                    activeOpacity={0.7}
                    className={`flex-row items-center justify-between px-4 py-3 rounded-2xl border ${
                      selected ? 'bg-indigo-50 border-indigo-300' : 'bg-white border-slate-200'
                    }`}
                  >
                    <View className="flex-row items-center gap-3">
                      <View className={`w-8 h-8 rounded-full items-center justify-center ${selected ? 'bg-indigo-500' : 'bg-slate-200'}`}>
                        <Text className={`font-bold text-sm ${selected ? 'text-white' : 'text-slate-500'}`}>
                          {member.fullName.charAt(0)}
                        </Text>
                      </View>
                      <Text className={`font-medium ${selected ? 'text-indigo-700' : 'text-slate-600'}`}>
                        {member.fullName}
                      </Text>
                    </View>
                    {amount && selected && (
                      <Text className="text-sm text-slate-500">
                        {(parseFloat(amount) / selectedMemberIds.length).toFixed(2)} {household?.currency}
                      </Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Note */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Note (opzionale)</Text>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Aggiungi una nota..."
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={3}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-base text-slate-900"
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
