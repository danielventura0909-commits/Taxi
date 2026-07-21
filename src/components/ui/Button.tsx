import React from 'react';
import { Pressable, Text } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  className?: string;
  textClassName?: string;
}

export function Button({ title, onPress, variant = 'primary', className = '', textClassName = '' }: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-taxi';
      case 'secondary':
        return 'bg-slate-800 dark:bg-slate-700';
      case 'danger':
        return 'bg-red-600';
      case 'ghost':
        return 'bg-transparent';
    }
  };

  const getVariantTextStyles = () => {
    switch (variant) {
      case 'primary':
        return 'text-slate-950 font-bold';
      default:
        return 'text-white font-semibold';
    }
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        { transform: [{ scale: pressed ? 0.95 : 1 }] }
      ]}
      className={`px-6 py-4 rounded-2xl items-center justify-center flex-row ${getVariantStyles()} ${className}`}
    >
      <Text className={`text-base text-center ${getVariantTextStyles()} ${textClassName}`}>
        {title}
      </Text>
    </Pressable>
  );
}
