import React from 'react';
import { View, Text } from 'react-native';
import { useApp } from '@/context/AppContext';

interface CardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}

export function Card({ title, subtitle, children, className = '' }: CardProps) {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  return (
    <View className={`border rounded-[28px] p-5 shadow-sm ${
      isDark ? 'bg-[#161F30] border-slate-800/80' : 'bg-white border-slate-200/80'
    } ${className}`}>
      {title && (
        <View className="mb-4">
          <Text className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</Text>
          {subtitle && <Text className={`text-xs mt-1 ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>{subtitle}</Text>}
        </View>
      )}
      {children}
    </View>
  );
}
