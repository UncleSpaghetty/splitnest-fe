import { View, Text, TouchableOpacity, SafeAreaView, Share, Alert } from 'react-native';
import { router } from 'expo-router';
import { useHouseholdStore } from '../../src/store/useHouseholdStore';

export default function InviteScreen() {
  const household = useHouseholdStore((s) => s.activeHousehold);
  const inviteCode = 'SPLITNEST-' + (household?.id ?? 'ABC123').toUpperCase().slice(-6);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Unisciti alla mia casa su SplitNest!\n\nCasa: ${household?.name}\nCodice: ${inviteCode}\n\nScarica l'app: https://splitnest.app`,
      });
    } catch {
      Alert.alert('Errore', 'Impossibile condividere il link');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-20 h-20 bg-indigo-50 rounded-3xl items-center justify-center mb-6">
          <Text className="text-4xl">👋</Text>
        </View>

        <Text className="text-2xl font-bold text-slate-900 mb-2 text-center">
          Invita i tuoi coinquilini
        </Text>
        <Text className="text-slate-500 text-center mb-10 leading-relaxed">
          Condividi il codice o il link per far entrare i tuoi coinquilini nella casa
        </Text>

        {/* Invite Code */}
        <View className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-6 items-center">
          <Text className="text-sm text-slate-400 mb-2">Codice invito</Text>
          <Text className="text-2xl font-bold text-indigo-500 tracking-widest">
            {inviteCode}
          </Text>
        </View>

        {/* Share button */}
        <TouchableOpacity
          onPress={handleShare}
          activeOpacity={0.8}
          className="w-full bg-indigo-500 rounded-2xl py-4 items-center mb-3"
        >
          <Text className="text-white font-semibold text-base">📤 Condividi link invito</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace('/(tabs)/')}
          activeOpacity={0.7}
          className="w-full py-3 items-center"
        >
          <Text className="text-slate-400 text-base">Fai dopo</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
