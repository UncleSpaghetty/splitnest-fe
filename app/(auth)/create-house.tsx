import { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, SafeAreaView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useHouseholdStore } from '../../src/store/useHouseholdStore';

const CURRENCIES = ['€', '$', '£', '¥'];

export default function CreateHouseScreen() {
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('€');
  const addHousehold = useHouseholdStore((s) => s.addHousehold);
  const setActiveHousehold = useHouseholdStore((s) => s.setActiveHousehold);

  const handleCreate = () => {
    if (!name.trim()) return;
    const household = {
      id: `house-${Date.now()}`,
      name: name.trim(),
      currency,
      createdByUserId: 'user-1',
      members: [{ userId: 'user-1', fullName: 'Tu', role: 'admin' as const, status: 'active' as const }],
    };
    addHousehold(household);
    setActiveHousehold(household);
    router.replace('/(auth)/invite');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-slate-900 mb-1">Crea la tua casa</Text>
          <Text className="text-slate-500">Dai un nome al vostro spazio condiviso</Text>
        </View>

        <View className="px-6 gap-6">
          {/* Emoji */}
          <View className="items-center py-6">
            <View className="w-24 h-24 bg-indigo-50 rounded-3xl items-center justify-center">
              <Text className="text-5xl">🏠</Text>
            </View>
          </View>

          {/* Name */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Nome casa</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Es. Appartamento Via Roma"
              placeholderTextColor="#94A3B8"
              className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-base text-slate-900"
              autoFocus
            />
          </View>

          {/* Currency */}
          <View>
            <Text className="text-sm font-medium text-slate-700 mb-2">Valuta</Text>
            <View className="flex-row gap-2 flex-wrap">
              {CURRENCIES.map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setCurrency(c)}
                  activeOpacity={0.7}
                  className={`px-5 py-3 rounded-xl border ${
                    currency === c
                      ? 'bg-indigo-500 border-indigo-500'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <Text className={`text-lg font-semibold ${currency === c ? 'text-white' : 'text-slate-700'}`}>
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="px-6 pb-10 pt-4">
        <TouchableOpacity
          onPress={handleCreate}
          activeOpacity={0.8}
          disabled={!name.trim()}
          className={`w-full py-4 rounded-2xl items-center ${name.trim() ? 'bg-indigo-500' : 'bg-indigo-200'}`}
        >
          <Text className="text-white font-semibold text-base">Crea casa</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
