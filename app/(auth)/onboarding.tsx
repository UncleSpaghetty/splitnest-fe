import { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../src/constants/colors';

const slides = [
  {
    emoji: '👥',
    title: 'Gestisci insieme',
    description: 'Crea una casa condivisa e invita i tuoi coinquilini per tenere traccia delle spese in tempo reale',
  },
  {
    emoji: '🧾',
    title: 'Dividi facilmente',
    description: 'Aggiungi spese e dividile in modo uguale o con quote personalizzate. Allega scontrini per maggiore trasparenza',
  },
  {
    emoji: '📊',
    title: 'Sempre in pareggio',
    description: 'Vedi chi deve a chi con un colpo d\'occhio. Salda i debiti e gestisci i pagamenti ricorrenti',
  },
];

export default function OnboardingScreen() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      router.replace('/(auth)/create-house');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6 py-12">
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          className="w-32 h-32 rounded-3xl items-center justify-center mb-12"
          style={{ borderRadius: 32 }}
        >
          <Text className="text-6xl">{slide.emoji}</Text>
        </LinearGradient>

        <Text className="text-3xl font-bold text-slate-900 text-center mb-4">
          {slide.title}
        </Text>
        <Text className="text-slate-500 text-center text-base leading-relaxed max-w-xs">
          {slide.description}
        </Text>

        {/* Dots */}
        <View className="flex-row gap-2 mt-10">
          {slides.map((_, i) => (
            <View
              key={i}
              className={`h-2 rounded-full ${i === current ? 'w-8 bg-indigo-500' : 'w-2 bg-slate-200'}`}
            />
          ))}
        </View>
      </View>

      <View className="px-6 pb-10 gap-3">
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.8}
          className="w-full bg-indigo-500 rounded-2xl py-4 items-center"
        >
          <Text className="text-white font-semibold text-base">
            {current === slides.length - 1 ? 'Inizia' : 'Avanti'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace('/(auth)/create-house')}
          activeOpacity={0.7}
          className="w-full py-3 items-center"
        >
          <Text className="text-slate-400 text-base">Salta</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
