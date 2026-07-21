import React from 'react';
import { View, Text } from 'react-native';

interface CardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}

export function Card({ title, subtitle, children, className = '' }: CardProps) {
  return (
    <View className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm ${className}`}>
      {title && (
        <View className="mb-4">
          <Text className="text-xl font-bold text-slate-900 dark:text-white">{title}</Text>
          {subtitle && <Text className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</Text>}
        </View>
      )}
      {children}
    </View>
  );
}
