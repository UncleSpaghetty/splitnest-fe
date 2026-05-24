import { ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../src/constants/colors';

const features = [
  { emoji: '🏠', label: 'Case illimitate', free: '1 casa', premium: 'Illimitate' },
  { emoji: '👥', label: 'Membri illimitati', free: 'Max 4', premium: 'Illimitati' },
  { emoji: '🔄', label: 'Pagamenti ricorrenti', free: 'Max 3', premium: 'Illimitati' },
  { emoji: '📎', label: 'Allegati immagini', free: '20/mese', premium: 'Illimitati' },
  { emoji: '📊', label: 'Report avanzati', free: '—', premium: '✓' },
  { emoji: '📄', label: 'Export PDF & CSV', free: '—', premium: '✓' },
  { emoji: '🤖', label: 'OCR scontrini', free: '—', premium: '✓' },
  { emoji: '🚫', label: 'Niente pubblicità', free: '—', premium: '✓' },
];

export default function PremiumPaywallScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center gap-3 px-6 py-4 border-b border-slate-100">
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          className="w-9 h-9 bg-slate-100 rounded-xl items-center justify-center"
        >
          <Text className="text-slate-600 text-lg">✕</Text>
        </TouchableOpacity>
        <Text className="flex-1 text-lg font-bold text-slate-900">SplitNest Premium</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <LinearGradient
          colors={[COLORS.premium, COLORS.premiumDark]}
          className="mx-6 mt-6 mb-6 rounded-2xl p-8 items-center"
        >
          <Text className="text-5xl mb-4">👑</Text>
          <Text className="text-2xl font-bold text-white mb-2 text-center">
            Passa a Premium
          </Text>
          <Text className="text-white/80 text-center text-sm leading-relaxed">
            Sblocca tutte le funzionalità e gestisci la tua casa senza limiti
          </Text>
        </LinearGradient>

        {/* Plans */}
        <View className="px-6 gap-3 mb-6">
          {/* Monthly */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="w-full border-2 border-slate-200 rounded-2xl p-5 flex-row items-center justify-between"
          >
            <View>
              <Text className="text-slate-900 font-semibold text-base">Piano mensile</Text>
              <Text className="text-slate-400 text-sm">Cancella quando vuoi</Text>
            </View>
            <View className="items-end">
              <Text className="text-slate-900 font-bold text-xl">€1.99</Text>
              <Text className="text-slate-400 text-xs">/mese</Text>
            </View>
          </TouchableOpacity>

          {/* Annual - recommended */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="w-full border-2 border-amber-400 rounded-2xl p-5 flex-row items-center justify-between bg-amber-50"
          >
            <View>
              <View className="flex-row items-center gap-2 mb-0.5">
                <Text className="text-slate-900 font-semibold text-base">Piano annuale</Text>
                <View className="bg-amber-400 rounded-full px-2 py-0.5">
                  <Text className="text-white text-xs font-bold">-37%</Text>
                </View>
              </View>
              <Text className="text-slate-400 text-sm">€1.25/mese · Risparmia €9</Text>
            </View>
            <View className="items-end">
              <Text className="text-amber-600 font-bold text-xl">€14.99</Text>
              <Text className="text-slate-400 text-xs">/anno</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Feature comparison */}
        <View className="px-6 mb-6">
          <Text className="text-slate-900 font-bold text-base mb-3">Cosa include Premium</Text>
          <View className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <View className="flex-row bg-slate-50 px-4 py-3 border-b border-slate-200">
              <Text className="flex-1 text-xs font-semibold text-slate-400 uppercase">Funzione</Text>
              <Text className="w-16 text-xs font-semibold text-slate-400 text-center uppercase">Free</Text>
              <Text className="w-20 text-xs font-semibold text-amber-600 text-center uppercase">Premium</Text>
            </View>
            {features.map((f, idx) => (
              <View
                key={f.label}
                className={`flex-row items-center px-4 py-3 ${idx < features.length - 1 ? 'border-b border-slate-100' : ''}`}
              >
                <View className="flex-row items-center gap-2 flex-1">
                  <Text className="text-base">{f.emoji}</Text>
                  <Text className="text-slate-700 text-sm">{f.label}</Text>
                </View>
                <Text className="w-16 text-xs text-slate-400 text-center">{f.free}</Text>
                <Text className="w-20 text-xs text-amber-600 font-medium text-center">{f.premium}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA */}
        <View className="px-6 pb-10 gap-3">
          <TouchableOpacity
            activeOpacity={0.8}
            className="w-full bg-amber-500 rounded-2xl py-4 items-center"
          >
            <Text className="text-white font-bold text-base">Inizia Premium · €14.99/anno</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            className="w-full py-3 items-center"
          >
            <Text className="text-slate-400 text-sm">Ripristina acquisto</Text>
          </TouchableOpacity>

          <Text className="text-xs text-slate-400 text-center">
            Il pagamento viene addebitato al tuo account. L'abbonamento si rinnova automaticamente.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
