import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../src/constants/colors';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function LoginScreen() {
  const setUser = useAuthStore((s) => s.setUser);

  const handleGoogleLogin = () => {
    // Mock login for prototype
    setUser({
      id: 'user-1',
      email: 'tu@splitnest.app',
      fullName: 'Tu',
      isPremium: false,
    });
    router.replace('/(auth)/onboarding');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6 pb-10">
        {/* Logo */}
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          className="w-20 h-20 rounded-3xl items-center justify-center mb-8"
          style={{ borderRadius: 24 }}
        >
          <Text className="text-4xl">🏠</Text>
        </LinearGradient>

        <Text className="text-3xl font-bold text-slate-900 mb-2">Benvenuto in SplitNest</Text>
        <Text className="text-slate-500 text-center mb-12 max-w-xs leading-relaxed">
          Il modo più semplice per dividere le spese con i tuoi coinquilini
        </Text>

        {/* Buttons */}
        <View className="w-full gap-3">
          <TouchableOpacity
            onPress={handleGoogleLogin}
            activeOpacity={0.8}
            className="w-full flex-row items-center justify-center gap-3 px-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm"
          >
            <Text className="text-lg">G</Text>
            <Text className="text-slate-800 font-semibold text-base">Continua con Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleGoogleLogin}
            activeOpacity={0.8}
            className="w-full flex-row items-center justify-center gap-3 px-6 py-4 bg-slate-900 rounded-2xl"
          >
            <Text className="text-white font-semibold text-base">Continua con Apple</Text>
          </TouchableOpacity>
        </View>

        <Text className="text-xs text-slate-400 text-center mt-8 max-w-xs">
          Continuando, accetti i nostri Termini di Servizio e la Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
}
