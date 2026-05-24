import { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../src/constants/colors';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientEnd]}
      className="flex-1 items-center justify-center"
    >
      <View className="w-24 h-24 bg-white/20 rounded-3xl items-center justify-center mb-6">
        <Text className="text-5xl">🏠</Text>
      </View>
      <Text className="text-4xl font-bold text-white tracking-tight">SplitNest</Text>
      <Text className="text-white/70 text-base mt-2">Spese condivise, senza stress</Text>
    </LinearGradient>
  );
}
