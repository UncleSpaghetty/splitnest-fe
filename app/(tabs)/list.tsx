import { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { useExpenseStore } from '../../src/store/useExpenseStore';
import type { TodoItem } from '../../src/types';

export default function SharedListScreen() {
  const todos = useExpenseStore((s) => s.todos);
  const addTodo = useExpenseStore((s) => s.addTodo);
  const toggleTodo = useExpenseStore((s) => s.toggleTodo);
  const deleteTodo = useExpenseStore((s) => s.deleteTodo);
  const [newItem, setNewItem] = useState('');

  const active = todos.filter((t) => !t.isCompleted);
  const completed = todos.filter((t) => t.isCompleted);

  const handleAdd = () => {
    if (!newItem.trim()) return;
    const todo: TodoItem = {
      id: `todo-${Date.now()}`,
      householdId: 'house-1',
      title: newItem.trim(),
      isCompleted: false,
      createdByName: 'Tu',
      createdAt: new Date().toISOString(),
    };
    addTodo(todo);
    setNewItem('');
  };

  const TodoRow = ({ item }: { item: TodoItem }) => (
    <View className="flex-row items-center gap-3 p-4 bg-white border border-slate-200 rounded-2xl">
      <TouchableOpacity
        onPress={() => toggleTodo(item.id)}
        activeOpacity={0.7}
        className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
          item.isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'
        }`}
      >
        {item.isCompleted && <Text className="text-white text-xs">✓</Text>}
      </TouchableOpacity>

      <View className="flex-1 min-w-0">
        <Text
          className={`font-medium ${item.isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text className="text-xs text-slate-400">
          {item.assignedToName ? `Assegnato a ${item.assignedToName}` : `Aggiunto da ${item.createdByName}`}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => deleteTodo(item.id)}
        activeOpacity={0.7}
        className="w-8 h-8 items-center justify-center"
      >
        <Text className="text-slate-300">🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="px-6 py-4 bg-white border-b border-slate-200 flex-row items-center justify-between">
        <Text className="text-xl font-bold text-slate-900">Lista condivisa</Text>
        <View className="flex-row items-center gap-2 px-3 py-1 bg-slate-100 rounded-xl">
          <Text className="text-xs text-slate-500">{active.length} da fare</Text>
        </View>
      </View>

      {/* Add item */}
      <View className="px-6 py-4 bg-white border-b border-slate-200">
        <View className="flex-row items-center gap-3">
          <TextInput
            value={newItem}
            onChangeText={setNewItem}
            placeholder="Aggiungi un elemento..."
            placeholderTextColor="#94A3B8"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-base text-slate-900"
            onSubmitEditing={handleAdd}
            returnKeyType="done"
          />
          <TouchableOpacity
            onPress={handleAdd}
            disabled={!newItem.trim()}
            activeOpacity={0.8}
            className={`w-12 h-12 rounded-2xl items-center justify-center ${
              newItem.trim() ? 'bg-indigo-500' : 'bg-indigo-200'
            }`}
          >
            <Text className="text-white text-xl font-bold">+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-4 pb-24 gap-6">
          {active.length > 0 && (
            <View>
              <Text className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Da fare
              </Text>
              <View className="gap-2">
                {active.map((item) => <TodoRow key={item.id} item={item} />)}
              </View>
            </View>
          )}

          {completed.length > 0 && (
            <View>
              <Text className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Completati
              </Text>
              <View className="gap-2">
                {completed.map((item) => <TodoRow key={item.id} item={item} />)}
              </View>
            </View>
          )}

          {todos.length === 0 && (
            <View className="items-center py-12">
              <Text className="text-4xl mb-4">📋</Text>
              <Text className="text-slate-500 text-base">La lista è vuota</Text>
              <Text className="text-slate-400 text-sm mt-1">Aggiungi il primo elemento</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
