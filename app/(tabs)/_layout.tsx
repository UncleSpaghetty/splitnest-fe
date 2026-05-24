import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';
import { COLORS } from '../../src/constants/colors';

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View className="items-center gap-0.5">
      <Text className="text-xl">{emoji}</Text>
      <Text
        className="text-xs"
        style={{ color: focused ? COLORS.primary : COLORS.muted }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" label="Home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🧾" label="Spese" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="balances"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="⚖️" label="Saldi" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="list"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="📋" label="Lista" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="⚙️" label="Impostazioni" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
