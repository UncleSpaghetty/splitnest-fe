import { View, Text } from 'react-native';
import { COLORS } from '../constants/colors';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  url?: string;
}

const sizeMap = {
  sm: { container: 'w-8 h-8', text: 'text-sm' },
  md: { container: 'w-10 h-10', text: 'text-base' },
  lg: { container: 'w-12 h-12', text: 'text-lg' },
};

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const initial = name.charAt(0).toUpperCase();
  const s = sizeMap[size];

  return (
    <View
      className={`${s.container} rounded-full items-center justify-center`}
      style={{ backgroundColor: COLORS.primary }}
    >
      <Text className={`${s.text} text-white font-semibold`}>{initial}</Text>
    </View>
  );
}
