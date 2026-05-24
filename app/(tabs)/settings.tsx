import { ScrollView, View, Text, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useHouseholdStore } from '../../src/store/useHouseholdStore';
import { Avatar } from '../../src/components/Avatar';
import { COLORS } from '../../src/constants/colors';

interface SettingItem {
  emoji: string;
  label: string;
  subtitle?: string;
  action?: () => void;
  highlight?: boolean;
  danger?: boolean;
}

interface SettingsSection {
  title: string;
  items: SettingItem[];
}

export default function SettingsScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const household = useHouseholdStore((s) => s.activeHousehold);

  const sections: SettingsSection[] = [
    {
      title: 'Casa',
      items: [
        {
          emoji: '🏠',
          label: 'Dettagli casa',
          subtitle: household?.name ?? '—',
        },
        {
          emoji: '👥',
          label: 'Gestisci coinquilini',
          subtitle: `${household?.members.length ?? 0} membri`,
        },
        {
          emoji: '🔗',
          label: 'Invita coinquilini',
          action: () => router.push('/(auth)/invite'),
        },
      ],
    },
    {
      title: 'Preferenze',
      items: [
        { emoji: '🔔', label: 'Notifiche', subtitle: 'Tutte attive' },
        {
          emoji: '🔄',
          label: 'Pagamenti ricorrenti',
          action: () => router.push('/recurring/'),
        },
      ],
    },
    {
      title: 'Premium',
      items: [
        {
          emoji: '👑',
          label: 'Passa a Premium',
          subtitle: '€1.99/mese · €14.99/anno',
          action: () => router.push('/premium/'),
          highlight: true,
        },
      ],
    },
    {
      title: 'Account',
      items: [
        { emoji: '🔒', label: 'Privacy e sicurezza' },
        { emoji: '📄', label: 'Termini e condizioni' },
        { emoji: '❓', label: 'Aiuto e supporto' },
        {
          emoji: '🚪',
          label: 'Esci',
          danger: true,
          action: () => {
            Alert.alert('Esci', 'Sei sicuro di voler uscire?', [
              { text: 'Annulla', style: 'cancel' },
              {
                text: 'Esci',
                style: 'destructive',
                onPress: () => {
                  logout();
                  router.replace('/(auth)/login');
                },
              },
            ]);
          },
        },
      ],
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          className="mx-6 mt-6 mb-4 p-6 rounded-2xl"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-16 h-16 bg-white/20 rounded-full items-center justify-center">
              <Text className="text-2xl font-bold text-white">
                {(user?.fullName ?? 'T').charAt(0)}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-white text-xl font-bold">{user?.fullName ?? 'Utente'}</Text>
              <Text className="text-white/70 text-sm">{user?.email ?? ''}</Text>
            </View>
          </View>
        </LinearGradient>

        <View className="px-6 pb-24 gap-6">
          {sections.map((section) => (
            <View key={section.title}>
              <Text className="text-xs font-semibold text-slate-400 mb-2 px-2 uppercase tracking-wider">
                {section.title}
              </Text>
              <View className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                {section.items.map((item, idx) => (
                  <TouchableOpacity
                    key={item.label}
                    onPress={item.action}
                    activeOpacity={item.action ? 0.7 : 1}
                    className={`flex-row items-center gap-4 p-4 ${
                      idx < section.items.length - 1 ? 'border-b border-slate-100' : ''
                    } ${item.highlight ? 'bg-amber-50' : ''}`}
                  >
                    <View
                      className={`w-10 h-10 rounded-xl items-center justify-center ${
                        item.highlight ? 'bg-amber-100' : 'bg-slate-100'
                      }`}
                    >
                      <Text className="text-lg">{item.emoji}</Text>
                    </View>
                    <View className="flex-1">
                      <Text
                        className={`font-medium ${item.danger ? 'text-red-500' : item.highlight ? 'text-amber-700' : 'text-slate-900'}`}
                      >
                        {item.label}
                      </Text>
                      {item.subtitle && (
                        <Text className="text-xs text-slate-400 mt-0.5">{item.subtitle}</Text>
                      )}
                    </View>
                    {item.action && (
                      <Text className="text-slate-300">›</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
