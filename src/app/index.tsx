import React, { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function LoginScreen() {
  const router = useRouter();
  const { role, setRole, theme, setTheme } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (role === 'admin') {
      router.push('/admin/dashboard');
    } else if (role === 'conductor') {
      router.push('/conductor/dashboard');
    } else {
      router.push('/cliente/dashboard');
    }
  };

  const isDark = theme === 'dark';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className={`flex-1 ${isDark ? 'bg-[#0C0E17]' : 'bg-slate-50'}`}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <SafeAreaView className="flex-grow justify-between px-6 py-8">
          
          {/* Top Bar with Live/Dark toggle */}
          <View className="flex-row justify-between items-center mb-6">
            <Text className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
              taxo<Text className="text-taxi">.</Text>
            </Text>
            
            {/* Live / Dark theme selector toggle */}
            <View className="flex-row bg-slate-200 dark:bg-slate-800/80 p-1 rounded-full">
              <Pressable
                onPress={() => setTheme('light')}
                className={`px-4 py-1.5 rounded-full ${theme === 'light' ? 'bg-taxi' : ''}`}
              >
                <Text className={`text-xs font-bold ${theme === 'light' ? 'text-slate-950' : 'text-slate-400'}`}>
                  LIVE
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setTheme('dark')}
                className={`px-4 py-1.5 rounded-full ${theme === 'dark' ? 'bg-taxi' : ''}`}
              >
                <Text className={`text-xs font-bold ${theme === 'dark' ? 'text-slate-950' : 'text-slate-400'}`}>
                  DARK
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Main Hero Card exactly resembling Image 1 & 3 */}
          <View className="my-auto gap-8">
            <View>
              <Text className={`text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Moverse es <Text className="text-taxi">Fácil</Text>
              </Text>
              <Text className={`text-sm mt-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Ingresa tus credenciales para administrar, conducir o viajar ahora mismo.
              </Text>
            </View>

            {/* Premium Role Selector Card resembling Image 1 cards */}
            <View className="bg-slate-100 dark:bg-[#161F30] border border-slate-200 dark:border-slate-800/80 p-2 rounded-3xl flex-row justify-around gap-1">
              {(['cliente', 'conductor', 'admin'] as const).map((r) => (
                <Pressable
                  key={r}
                  onPress={() => setRole(r)}
                  className={`flex-1 py-3 rounded-2xl items-center ${
                    role === r ? 'bg-taxi' : 'bg-transparent'
                  }`}
                >
                  <Text className={`text-xs font-black ${
                    role === r ? 'text-slate-950' : isDark ? 'text-slate-200' : 'text-slate-600'
                  }`}>
                    {r.toUpperCase()}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Card Form */}
            <Card className={`${isDark ? 'bg-[#161F30] border-slate-700/60' : 'bg-white border-slate-100'} shadow-xl p-6`}>
              <Text className={`text-lg font-bold mb-6 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Acceso {role === 'cliente' ? 'Cliente' : role === 'conductor' ? 'Conductor' : 'Administrador'}
              </Text>

              {/* Form Input fields resembling Image 3 design */}
              <View className="gap-4 mb-6">
                <View>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Correo Electrónico"
                    placeholderTextColor={isDark ? '#6B7280' : '#94A3B8'}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    className={`border rounded-2xl px-4 py-3.5 text-base ${
                      isDark 
                        ? 'bg-[#0B0F19] border-slate-800 text-white focus:border-taxi' 
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-taxi'
                    }`}
                  />
                </View>

                <View>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Contraseña"
                    placeholderTextColor={isDark ? '#6B7280' : '#94A3B8'}
                    secureTextEntry
                    className={`border rounded-2xl px-4 py-3.5 text-base ${
                      isDark 
                        ? 'bg-[#0B0F19] border-slate-800 text-white focus:border-taxi' 
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-taxi'
                    }`}
                  />
                </View>
              </View>

              <Button
                title="LOG IN"
                onPress={handleLogin}
                className="w-full bg-taxi rounded-2xl py-4"
                textClassName="text-slate-950 font-black text-sm uppercase tracking-widest"
              />
            </Card>
          </View>

          {/* Social login reference */}
          <View className="items-center mt-6">
            <Text className={`text-xs font-semibold ${isDark ? 'text-slate-500' : 'text-slate-400'} uppercase tracking-widest mb-3`}>
              O conéctate con
            </Text>
            <View className="flex-row gap-4">
              {['logo-apple', 'globe-outline', 'person-outline'].map((iconName, idx) => (
                <Pressable 
                  key={idx} 
                  className={`w-12 h-12 rounded-full items-center justify-center border ${
                    isDark ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <Ionicons name={iconName as any} size={20} color={isDark ? '#FFF' : '#0F172A'} />
                </Pressable>
              ))}
            </View>
          </View>

        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
