import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, Pressable, Image, TextInput } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function ConductorDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme, setTheme } = useApp();
  const [activeTab, setActiveTab] = useState<'consola' | 'ajustes'>('consola');

  // Operational states
  const [isOnline, setIsOnline] = useState(false);
  const [autoAccept, setAutoAccept] = useState(true);
  const [maxDistance, setMaxDistance] = useState('5'); // km
  const [workingZone, setWorkingZone] = useState('Zona 10, Guatemala');

  // Driver profile states
  const [driverName, setDriverName] = useState('Carlos Mendoza');
  const [licenseType, setLicenseType] = useState('Tipo A (Profesional)');
  const [licenseNumber, setLicenseNumber] = useState('LIC-59281-GT');
  const [withdrawalMethod, setWithdrawalMethod] = useState<'banco' | 'efectivo'>('banco');
  const [bankAccount, setBankAccount] = useState('Industrial Ahorros **** 9821');

  const isDark = theme === 'dark';
  const [headerVisible, setHeaderVisible] = useState(true);

  const handleScroll = (event: any) => {
    const yOffset = event.nativeEvent.contentOffset.y;
    if (yOffset > 30 && headerVisible) {
      setHeaderVisible(false);
    } else if (yOffset <= 30 && !headerVisible) {
      setHeaderVisible(true);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-[#09090B]' : 'bg-[#F8FAFC]'}`} edges={['top', 'left', 'right']}>
      
      {/* Curved Premium Header - Absolutely positioned to prevent layout jumps/bugs */}
      <View 
        className={`absolute left-0 right-0 px-6 py-5 flex-row justify-between items-center rounded-b-[40px] border-b-2 shadow-xl z-50 transition-all duration-300 ${
          isDark ? 'border-[#F5C000]/10 bg-[#09090B]' : 'border-slate-200 bg-white'
        }`}
        style={{
          top: 0,
          transform: [{ translateY: headerVisible ? 0 : -140 }],
          opacity: headerVisible ? 1 : 0,
        }}
      >
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-taxi justify-center items-center">
            <Text className="text-slate-950 font-black text-lg">🚖</Text>
          </View>
          <View>
            <Text className="text-[9px] font-black text-taxi tracking-wider">CHOFER PROFESIONAL</Text>
            <Text className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{driverName}</Text>
          </View>
        </View>

        <Pressable 
          onPress={() => setTheme(isDark ? 'light' : 'dark')}
          className={`p-2 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}
        >
          <Text className="text-xs">{isDark ? '☀️ Live' : '🌙 Dark'}</Text>
        </Pressable>
      </View>

      {/* Main Content ScrollView - padding top to prevent jump layout bugs */}
      <ScrollView 
        className="flex-1 px-6" 
        contentContainerStyle={{ paddingTop: headerVisible ? 100 : 20 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        
        {/* ==================== TAB 1: CONSOLA DE VIAJES ==================== */}
        {activeTab === 'consola' && (
          <View className="gap-6 pb-40">
            {/* Dispatch Status Switch - Styled in Gold exactly like Image 1 */}
            <Card className={`border-l-4 border-l-[#09090B] shadow-xl ${
              isDark ? 'bg-[#F5C000] border-[#F5C000]' : 'bg-[#F5C000] border-[#F5C000]'
            }`}>
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-base font-black text-slate-950">
                    Conexión al Turno
                  </Text>
                  <Text className="text-xs text-slate-800 mt-0.5">
                    {isOnline ? 'Disponible para recibir despachos en Zona 10' : 'Desconectado'}
                  </Text>
                </View>
                <Switch
                  value={isOnline}
                  onValueChange={setIsOnline}
                  trackColor={{ false: '#09090B', true: '#FFF' }}
                  thumbColor="#09090B"
                />
              </View>
            </Card>

            {/* Mock Navigation Map */}
            <Card className="h-56 relative overflow-hidden justify-center items-center bg-[#0F172A] rounded-[28px] border border-slate-800/40">
              <View className="absolute inset-0 bg-[#0F172A] items-center justify-center">
                <Text className="text-slate-700 text-6xl">🗺️</Text>
                <Text className="text-xs text-slate-400 mt-2 font-bold uppercase tracking-wider">
                  Navegación Activa
                </Text>
                {isOnline && (
                  <View className="flex-row items-center gap-1.5 mt-3 bg-green-500/20 px-3 py-1 rounded-full">
                    <View className="w-2 h-2 rounded-full bg-green-500" />
                    <Text className="text-[10px] text-green-400 font-bold uppercase">
                      Buscando solicitudes cercanas...
                    </Text>
                  </View>
                )}
              </View>
            </Card>

            {/* Stats Breakdown */}
            <View className="flex-row gap-4">
              <Card className={`flex-1 p-4 bg-white border-white shadow-md`}>
                <Text className="text-[10px] font-black text-slate-500 uppercase">Ganancias Hoy</Text>
                <Text className="text-2xl font-black mt-1 text-slate-950">$145.50</Text>
              </Card>
              <Card className={`flex-1 p-4 bg-white border-white shadow-md`}>
                <Text className="text-[10px] font-black text-slate-500 uppercase">Viajes Hoy</Text>
                <Text className="text-2xl font-black mt-1 text-slate-950">8 viajes</Text>
              </Card>
            </View>

            {/* Payment breakdown */}
            <Card title="Desglose de Caja" className={isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-3">
                <View className="flex-row justify-between items-center border-b border-slate-100 dark:border-slate-800/40 pb-2">
                  <Text className="text-xs text-slate-455">💳 Tarjeta (Visa/Mastercard)</Text>
                  <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>$95.00</Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <Text className="text-xs text-slate-455">💵 Efectivo Directo</Text>
                  <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>$50.50</Text>
                </View>
              </View>
            </Card>

            {/* Incident logs and SOS */}
            <Card title="Panel de Seguridad" className={isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-3">
                <Button
                  title="Reportar Incidente Mecánico"
                  variant="secondary"
                  onPress={() => alert('Reportar Falla Mecánica')}
                  className="py-3.5 rounded-2xl bg-slate-850"
                  textClassName="text-white"
                />
                <Button
                  title="🚨 BOTÓN DE PÁNICO (SOS)"
                  variant="danger"
                  onPress={() => alert('¡SOS ENVIADO A LA CENTRAL!')}
                  className="py-4 rounded-2xl shadow-lg shadow-red-600/30"
                  textClassName="font-black"
                />
              </View>
            </Card>
          </View>
        )}

        {/* ==================== TAB 2: AJUSTES DEL CONDUCTOR ==================== */}
        {activeTab === 'ajustes' && (
          <View className="gap-6 pb-40">
            <Text className={`text-xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Configuración de Chofer
            </Text>

            {/* Profile Detail inputs */}
            <Card title="Licencia y Documentación" className={isDark ? 'bg-[#18181B] border-slate-805' : 'bg-white border-slate-200'}>
              <View className="gap-4">
                <View>
                  <Text className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Nombre Completo</Text>
                  <TextInput
                    value={driverName}
                    onChangeText={setDriverName}
                    className={`border rounded-xl px-4 py-2.5 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>
                <View>
                  <Text className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Tipo de Licencia</Text>
                  <TextInput
                    value={licenseType}
                    onChangeText={setLicenseType}
                    className={`border rounded-xl px-4 py-2.5 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>
                <View>
                  <Text className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Número de Registro</Text>
                  <TextInput
                    value={licenseNumber}
                    onChangeText={setLicenseNumber}
                    className={`border rounded-xl px-4 py-2.5 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>
              </View>
            </Card>

            {/* Operational Preferences */}
            <Card title="Preferencias de Operación" className={isDark ? 'bg-[#18181B] border-slate-805' : 'bg-white border-slate-200'}>
              <View className="gap-4">
                <View className="flex-row justify-between items-center mb-2">
                  <View>
                    <Text className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Aceptación Automática</Text>
                    <Text className="text-[10px] text-slate-450 mt-0.5">Recibir viajes sin confirmación previa</Text>
                  </View>
                  <Switch
                    value={autoAccept}
                    onValueChange={setAutoAccept}
                    trackColor={{ false: '#94A3B8', true: '#F5C000' }}
                    thumbColor="#FFF"
                  />
                </View>
                
                <View>
                  <Text className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Radio de Despacho Máximo (km)</Text>
                  <TextInput
                    value={maxDistance}
                    onChangeText={setMaxDistance}
                    keyboardType="numeric"
                    className={`border rounded-xl px-4 py-2.5 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>

                <View>
                  <Text className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Zona Preferencial de Trabajo</Text>
                  <TextInput
                    value={workingZone}
                    onChangeText={setWorkingZone}
                    className={`border rounded-xl px-4 py-2.5 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>
              </View>
            </Card>

            {/* Cash-Out settings */}
            <Card title="Método de Retiro de Ganancias" className={isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <Pressable
                    onPress={() => setWithdrawalMethod('banco')}
                    className={`flex-1 p-3.5 rounded-2xl border-2 flex-row items-center justify-center gap-1.5 ${
                      withdrawalMethod === 'banco' 
                        ? 'bg-taxi/15 border-taxi' 
                        : isDark ? 'bg-[#09090B] border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <Text className="text-xs font-black text-slate-900 dark:text-white">🏦 Banco</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setWithdrawalMethod('efectivo')}
                    className={`flex-1 p-3.5 rounded-2xl border-2 flex-row items-center justify-center gap-1.5 ${
                      withdrawalMethod === 'efectivo' 
                        ? 'bg-taxi/15 border-taxi' 
                        : isDark ? 'bg-[#09090B] border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <Text className="text-xs font-black text-slate-900 dark:text-white">💵 Oficina</Text>
                  </Pressable>
                </View>

                {withdrawalMethod === 'banco' && (
                  <View>
                    <Text className="text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Cuenta Bancaria</Text>
                    <TextInput
                      value={bankAccount}
                      onChangeText={setBankAccount}
                      className={`border rounded-xl px-4 py-2.5 text-sm font-bold ${
                        isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </View>
                )}

                <Button
                  title="SOLICITAR RETIRO ($145.50)"
                  onPress={() => alert('Retiro solicitado')}
                  className="bg-taxi py-4 rounded-2xl"
                  textClassName="text-slate-950 font-black"
                />
              </View>
            </Card>

            <View className="mb-12">
              <Button
                title="CERRAR SESIÓN"
                variant="secondary"
                onPress={() => router.replace('/')}
                className="mt-4 py-4 rounded-2xl bg-slate-900 border border-slate-800 text-white"
              />
            </View>
          </View>
        )}

      </ScrollView>

      {/* ==================== FLOATING BOTTOM NAVIGATION BAR ==================== */}
      <View 
        className={`absolute left-6 right-6 border-2 rounded-[32px] shadow-2xl flex-row justify-around py-4.5 items-center ${
          isDark ? 'bg-[#09090B]/95 border-taxi/35 shadow-black/80' : 'bg-white/95 border-slate-250 shadow-slate-350'
        }`}
        style={{
          bottom: Math.max(insets.bottom, 16),
          elevation: 12,
        }}
      >
        <Pressable onPress={() => setActiveTab('consola')} className="items-center flex-1">
          <Text className="text-2xl">📊</Text>
          <Text className={`text-[10px] font-black mt-1 ${activeTab === 'consola' ? 'text-taxi' : 'text-slate-450'}`}>
            Consola
          </Text>
        </Pressable>

        <Pressable onPress={() => setActiveTab('ajustes')} className="items-center flex-1">
          <Text className="text-2xl">⚙️</Text>
          <Text className={`text-[10px] font-black mt-1 ${activeTab === 'ajustes' ? 'text-taxi' : 'text-slate-450'}`}>
            Ajustes
          </Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}
