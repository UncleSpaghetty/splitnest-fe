import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { COLORS } from '../../constants/colors';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  fullWidth = true,
}: ButtonProps) {
  const baseClass = 'rounded-xl items-center justify-center flex-row gap-2';
  const widthClass = fullWidth ? 'w-full' : '';

  const variantClass = {
    primary: 'bg-indigo-500',
    secondary: 'bg-slate-100',
    outline: 'bg-white border border-slate-200',
    ghost: 'bg-transparent',
    danger: 'bg-red-500',
  }[variant];

  const textClass = {
    primary: 'text-white font-semibold',
    secondary: 'text-slate-800 font-semibold',
    outline: 'text-slate-800 font-semibold',
    ghost: 'text-indigo-500 font-semibold',
    danger: 'text-white font-semibold',
  }[variant];

  const sizeClass = {
    sm: 'px-3 py-2',
    md: 'px-6 py-4',
    lg: 'px-8 py-5',
  }[size];

  const textSizeClass = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`${baseClass} ${widthClass} ${variantClass} ${sizeClass} ${
        disabled || loading ? 'opacity-50' : ''
      }`}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : COLORS.primary} />
      ) : (
        <Text className={`${textClass} ${textSizeClass}`}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
