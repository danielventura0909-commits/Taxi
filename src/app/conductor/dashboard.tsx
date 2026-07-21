import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, Pressable, Image, TextInput } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function ConductorDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme, setTheme } = useApp();
  const [activeTab, setActiveTab] = useState<'inicio' | 'ajustes'>('inicio');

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
  // Interactive Driver Trip Simulation states
  const [tripState, setTripState] = useState<'idle' | 'request_incoming' | 'heading_pickup' | 'in_trip' | 'trip_completed'>('idle');
  const [earningsToday, setEarningsToday] = useState(145.50);
  const [tripsCount, setTripsCount] = useState(8);

  const handleAcceptRequest = () => {
    setTripState('heading_pickup');
  };

  const handleArrivedPickup = () => {
    setTripState('in_trip');
  };

  const handleFinishTrip = () => {
    setTripState('trip_completed');
    setEarningsToday((prev) => prev + 14.50);
    setTripsCount((prev) => prev + 1);
  };

  const handleResetTrip = () => {
    setTripState('idle');
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-[#0C0E17]' : 'bg-[#F8FAFC]'}`} edges={['top', 'left', 'right']}>
      
      {/* Fixed Stable Header */}
      <View 
        className={`px-6 py-4 flex-row justify-between items-center border-b shadow-sm z-10 ${
          isDark ? 'border-slate-800 bg-[#0C0E17]' : 'border-slate-200 bg-white'
        }`}
      >
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-taxi justify-center items-center shadow-sm">
            <Ionicons name="car-sport" size={20} color="#09090B" />
          </View>
          <View>
            <Text className="text-[9px] font-black text-amber-500 tracking-wider uppercase">Chofer Profesional</Text>
            <Text className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{driverName}</Text>
          </View>
        </View>

        <Pressable 
          onPress={() => setTheme(isDark ? 'light' : 'dark')}
          className={`p-2.5 rounded-2xl flex-row items-center gap-1.5 ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}
        >
          <Ionicons name={isDark ? 'sunny' : 'moon'} size={16} color={isDark ? '#FACC15' : '#475569'} />
          <Text className={`text-xs font-bold ${isDark ? 'text-amber-400' : 'text-slate-700'}`}>
            {isDark ? 'Live' : 'Dark'}
          </Text>
        </Pressable>
      </View>

      {/* Main Content ScrollView */}
      <ScrollView 
        className="flex-1 px-6" 
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        
        {/* ==================== TAB 1: INICIO ==================== */}
        {activeTab === 'inicio' && (
          <View className="gap-6 pb-4">
            {/* Dispatch Status Switch - Crisp clean card surface with green accent border */}
            <Card className={`border-l-4 p-4 shadow-xl rounded-[28px] ${
              isOnline 
                ? isDark ? 'bg-[#1A2333] border-l-emerald-500 border-slate-800' : 'bg-white border-l-emerald-500 border-slate-200'
                : isDark ? 'bg-[#161F30] border-l-slate-600 border-slate-800' : 'bg-slate-100 border-l-slate-400 border-slate-200'
            }`}>
              <View className="flex-row items-center justify-between gap-3">
                <View className="flex-row items-center gap-3 flex-1">
                  <View className={`w-11 h-11 rounded-2xl items-center justify-center ${
                    isOnline ? 'bg-emerald-500/20' : isDark ? 'bg-slate-800' : 'bg-slate-200'
                  }`}>
                    <Ionicons 
                      name={isOnline ? 'car-sport' : 'car-sport-outline'} 
                      size={22} 
                      color={isOnline ? '#10B981' : isDark ? '#94A3B8' : '#64748B'} 
                    />
                  </View>
                  <View className="flex-1 justify-center">
                    <View className="flex-row items-center gap-2 flex-wrap">
                      <Text className={`text-sm font-black ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}>
                        {isOnline ? 'EN SERVICIO' : 'DESCONECTADO'}
                      </Text>
                      <View className={`px-2 py-0.5 rounded-full ${
                        isOnline ? 'bg-emerald-500/20 border border-emerald-500/30' : isDark ? 'bg-slate-800' : 'bg-slate-200'
                      }`}>
                        <Text className={`text-[9px] font-black uppercase ${
                          isOnline ? 'text-emerald-500' : isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          {isOnline ? 'CONECTADO' : 'OFFLINE'}
                        </Text>
                      </View>
                    </View>
                    <Text className={`text-[11px] mt-0.5 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      {isOnline ? 'Recibiendo solicitudes en Zona 10' : 'Toca el botón para conectar tu turno'}
                    </Text>
                  </View>
                </View>

                <Switch
                  value={isOnline}
                  onValueChange={(val) => {
                    setIsOnline(val);
                    if (!val) setTripState('idle');
                  }}
                  trackColor={{ false: '#94A3B8', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </Card>

            {/* ==================== DRIVER TRIP SIMULATOR (IDLE & INCOMING REQUEST) ==================== */}
            {isOnline && (
              <View className="gap-4">
                
                {/* State 1: IDLE */}
                {tripState === 'idle' && (
                  <Card className={`p-6 rounded-[28px] border-2 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
                    <View className="items-center py-4">
                      <View className="w-16 h-16 rounded-full bg-green-500/10 items-center justify-center mb-3">
                        <Ionicons name="radar-outline" size={36} color="#22C55E" />
                      </View>
                      <Text className={`font-black text-lg text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Buscando Solicitudes Cercanas...
                      </Text>
                      <Text className="text-xs text-slate-500 text-center mt-1 px-4">
                        Estás conectado y disponible en la zona activa (Zona 10).
                      </Text>

                      <Button
                        title="PROBAR SIMULACIÓN DE SOLICITUD"
                        variant="primary"
                        onPress={() => setTripState('request_incoming')}
                        className="mt-6 w-full py-4 rounded-2xl bg-amber-500 shadow-lg shadow-amber-500/30"
                        textClassName="text-slate-950 font-black text-xs uppercase tracking-wider"
                      />
                    </View>
                  </Card>
                )}

                {/* State 2: REQUEST INCOMING */}
                {tripState === 'request_incoming' && (
                  <Card className="p-6 rounded-[32px] border-2 border-amber-500 bg-amber-500/10 shadow-2xl">
                    <View className="flex-row items-center justify-between mb-4">
                      <View className="flex-row items-center gap-2">
                        <Ionicons name="notifications" size={18} color="#EAB308" />
                        <Text className="text-xs font-black text-amber-500 uppercase tracking-widest">
                          SOLICITUD DE VIAJE ENTRANTE
                        </Text>
                      </View>
                      <View className="bg-amber-500/20 px-2.5 py-1 rounded-full">
                        <Text className="text-xs font-black text-amber-500">15s</Text>
                      </View>
                    </View>
                    <View className={`p-5 rounded-2xl border mb-5 ${isDark ? 'bg-[#0C0E17]' : 'bg-white'} ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                      <View className="flex-row items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-3">
                        <View className="flex-row items-center gap-3">
                          <View className="w-12 h-12 rounded-full bg-amber-400/20 items-center justify-center">
                            <Ionicons name="person" size={24} color="#EAB308" />
                          </View>
                          <View>
                            <Text className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              Sofía Ramírez
                            </Text>
                            <View className="flex-row items-center gap-1 mt-0.5">
                              <Ionicons name="star" size={12} color="#EAB308" />
                              <Text className="text-[11px] text-amber-500 font-bold">
                                Pasajero VIP 4.9
                              </Text>
                            </View>
                          </View>
                        </View>
                        <Text className="text-2xl font-black text-green-500">$14.50</Text>
                      </View>

                      <View className="gap-3">
                        <View className="flex-row items-start gap-2.5">
                          <Ionicons name="location" size={18} color="#22C55E" className="mt-0.5" />
                          <View className="flex-1">
                            <Text className="text-[9px] font-bold text-slate-500 uppercase">PUNTO DE RECOLECCIÓN (ORIGEN)</Text>
                            <Text className={`text-xs font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              Zona 10, Edificio Pradera
                            </Text>
                          </View>
                        </View>
                        <View className="flex-row items-start gap-2.5">
                          <Ionicons name="flag" size={18} color="#EF4444" className="mt-0.5" />
                          <View className="flex-1">
                            <Text className="text-[9px] font-bold text-slate-500 uppercase">DESTINO DEL PASAJERO</Text>
                            <Text className={`text-xs font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              Zona 14, Av. Las Américas
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>

                    <View className="flex-row gap-3">
                      <Button
                        title="RECHAZAR"
                        variant="secondary"
                        onPress={() => setTripState('idle')}
                        className={`flex-1 py-4 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-200 border-slate-300'}`}
                        textClassName={`text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-800'}`}
                      />
                      <Button
                        title="ACEPTAR VIAJE"
                        variant="primary"
                        onPress={handleAcceptRequest}
                        className="flex-1 py-4 rounded-2xl bg-amber-500 shadow-md"
                        textClassName="text-slate-950 font-black text-xs"
                      />
                    </View>
                  </Card>
                )}

              </View>
            )} 

            {/* Stats Breakdown */}
            <View className="flex-row gap-4">
              <Card className={`flex-1 p-4 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'} shadow-md`}>
                <Text className="text-[10px] font-black text-slate-500 uppercase">Ganancias Hoy</Text>
                <Text className={`text-2xl font-black mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>${earningsToday.toFixed(2)}</Text>
              </Card>
              <Card className={`flex-1 p-4 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'} shadow-md`}>
                <Text className="text-[10px] font-black text-slate-500 uppercase">Viajes Hoy</Text>
                <Text className={`text-2xl font-black mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{tripsCount} viajes</Text>
              </Card>
            </View>

            <Card title="Desglose de Caja" className={isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-3">
                <View className="flex-row justify-between items-center border-b border-slate-100 dark:border-slate-800/40 pb-2">
                  <View className="flex-row items-center gap-2">
                    <Ionicons name="card-outline" size={16} color={isDark ? '#94A3B8' : '#64748B'} />
                    <Text className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Tarjeta (Visa/Mastercard)</Text>
                  </View>
                  <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>$95.00</Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center gap-2">
                    <Ionicons name="cash-outline" size={16} color={isDark ? '#94A3B8' : '#64748B'} />
                    <Text className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Efectivo Directo</Text>
                  </View>
                  <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>$50.50</Text>
                </View>
              </View>
            </Card>

            {/* Incident logs and SOS */}
            <Card title="Panel de Seguridad" className={isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-3">
                <Button
                  title="Reportar Incidente Mecánico"
                  variant="secondary"
                  onPress={() => alert('Reportar Falla Mecánica')}
                  className={`py-3.5 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}
                  textClassName={isDark ? 'text-white' : 'text-slate-800'}
                />
                <Button
                  title="BOTÓN DE PÁNICO (SOS)"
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
          <View className="gap-6 pb-4">
            <Text className={`text-xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Configuración de Chofer
            </Text>

            {/* Profile Detail inputs */}
            <Card title="Licencia y Documentación" className={isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}>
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
            <Card title="Preferencias de Operación" className={isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-4">
                <View className="flex-row justify-between items-center mb-2">
                  <View>
                    <Text className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Aceptación Automática</Text>
                    <Text className="text-[10px] text-slate-500 mt-0.5">Recibir viajes sin confirmación previa</Text>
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
            <Card title="Método de Retiro de Ganancias" className={isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <Pressable
                    onPress={() => setWithdrawalMethod('banco')}
                    className={`flex-1 p-3.5 rounded-2xl border-2 flex-row items-center justify-center gap-2 ${
                      withdrawalMethod === 'banco' 
                        ? 'bg-amber-500/10 border-amber-500' 
                        : isDark ? 'bg-[#09090B] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <Ionicons name="business-outline" size={16} color={withdrawalMethod === 'banco' ? '#EAB308' : isDark ? '#FFF' : '#0F172A'} />
                    <Text className={`text-xs font-black ${withdrawalMethod === 'banco' ? 'text-amber-500' : isDark ? 'text-white' : 'text-slate-900'}`}>Banco</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setWithdrawalMethod('efectivo')}
                    className={`flex-1 p-3.5 rounded-2xl border-2 flex-row items-center justify-center gap-2 ${
                      withdrawalMethod === 'efectivo' 
                        ? 'bg-amber-500/10 border-amber-500' 
                        : isDark ? 'bg-[#09090B] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <Ionicons name="cash-outline" size={16} color={withdrawalMethod === 'efectivo' ? '#EAB308' : isDark ? '#FFF' : '#0F172A'} />
                    <Text className={`text-xs font-black ${withdrawalMethod === 'efectivo' ? 'text-amber-500' : isDark ? 'text-white' : 'text-slate-900'}`}>Oficina</Text>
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
                  className="bg-amber-500 py-4 rounded-2xl"
                  textClassName="text-slate-950 font-black"
                />
              </View>
            </Card>

            <Button
              title="CERRAR SESIÓN"
              variant="secondary"
              onPress={() => router.replace('/')}
              className={`py-4 rounded-2xl border ${
                isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-200 border-slate-300 text-slate-900'
              }`}
              textClassName={isDark ? 'text-white' : 'text-slate-900'}
            />
          </View>
        )}

      </ScrollView>

      {/* ==================== FLOATING BOTTOM NAVIGATION BAR ==================== */}
      <View 
        className={`absolute left-5 right-5 rounded-full border flex-row justify-around py-2 px-3 items-center shadow-xl ${
          isDark 
            ? 'bg-[#12141C]/95 border-slate-800/80 shadow-black/80' 
            : 'bg-white/95 border-slate-200/80 shadow-slate-300/40'
        }`}
        style={{
          bottom: Math.max(insets.bottom, 16),
          elevation: 10,
        }}
      >
        <Pressable 
          onPress={() => setActiveTab('inicio')} 
          className={`items-center flex-1 py-2 px-3 rounded-full flex-row justify-center gap-2 ${
            activeTab === 'inicio' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'inicio' ? 'home' : 'home-outline'} 
            size={20} 
            color={activeTab === 'inicio' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'inicio' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Inicio
          </Text>
        </Pressable>

        <Pressable 
          onPress={() => setActiveTab('ajustes')} 
          className={`items-center flex-1 py-2 px-3 rounded-full flex-row justify-center gap-2 ${
            activeTab === 'ajustes' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'ajustes' ? 'settings' : 'settings-outline'} 
            size={20} 
            color={activeTab === 'ajustes' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'ajustes' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Ajustes
          </Text>
        </Pressable>
      </View>

      {/* ==================== FULL-SCREEN INDRIVE ACTIVE TRIP SIMULATION OVERLAY ==================== */}
      {isOnline && tripState !== 'idle' && tripState !== 'request_incoming' && (
        <View 
          className={`absolute inset-0 z-50 flex-1 justify-between ${
            isDark ? 'bg-[#09090B]' : 'bg-slate-100'
          }`}
          style={{ paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 16) }}
        >
          {/* Top InDrive Header Bar */}
          <View className={`px-6 py-4 flex-row items-center justify-between border-b shadow-md ${
            isDark ? 'bg-[#12141C] border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <View className="flex-row items-center gap-3">
              <View className={`w-3 h-3 rounded-full ${
                tripState === 'heading_pickup' ? 'bg-blue-500' : tripState === 'in_trip' ? 'bg-green-500' : 'bg-emerald-500'
              }`} />
              <View>
                <Text className="text-[10px] font-black text-amber-500 uppercase tracking-widest">
                  {tripState === 'heading_pickup' ? 'CAMINO AL PASAJERO (FASE 1)' : tripState === 'in_trip' ? 'VIAJE EN CURSO (FASE 2)' : 'RESUMEN Y COBRO'}
                </Text>
                <Text className={`text-sm font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {tripState === 'heading_pickup' ? 'Recolección: Zona 10, Edificio Pradera' : tripState === 'in_trip' ? 'Destino: Zona 14, Av. Las Américas' : '¡Viaje Finalizado!'}
                </Text>
              </View>
            </View>

            <Pressable 
              onPress={() => setTripState('idle')}
              className={`p-2.5 rounded-full border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}
            >
              <Ionicons name="close" size={20} color={isDark ? '#FFF' : '#0F172A'} />
            </Pressable>
          </View>

          {/* Main Full-Screen Map Route View */}
          <View className="flex-1 relative overflow-hidden justify-center items-center">
            <View className={`absolute inset-0 justify-center items-center ${
              isDark ? 'bg-[#0F172A]' : 'bg-blue-50/80'
            }`}>
              <Ionicons 
                name={tripState === 'heading_pickup' ? 'navigate' : tripState === 'in_trip' ? 'car-sport' : 'checkmark-circle'} 
                size={84} 
                color={tripState === 'heading_pickup' ? '#3B82F6' : tripState === 'in_trip' ? '#22C55E' : '#10B981'} 
              />
              
              <Text className={`text-base font-black mt-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {tripState === 'heading_pickup' && 'Navegando hacia Sofía Ramírez'}
                {tripState === 'in_trip' && 'Navegando a Zona 14, Av. Las Américas'}
                {tripState === 'trip_completed' && '¡Servicio Completado Exitosamente!'}
              </Text>
              
              <View className="bg-amber-500/20 px-4 py-1.5 rounded-full mt-2 border border-amber-500/40">
                <Text className="text-xs font-black text-amber-500 uppercase">
                  {tripState === 'heading_pickup' && 'ETA: 2 min • Distancia: 450m'}
                  {tripState === 'in_trip' && 'Taxímetro Activo: $14.50 • 3.2 km restantes'}
                  {tripState === 'trip_completed' && 'Ganancia Total Acreditada: +$14.50'}
                </Text>
              </View>
            </View>
          </View>

          {/* InDrive Style Bottom Sheet Panel */}
          <View className={`px-6 pt-5 pb-6 border-t-2 rounded-t-[36px] shadow-2xl ${
            isDark ? 'bg-[#12141C] border-slate-800' : 'bg-white border-slate-200'
          }`}>
            {/* Passenger Row */}
            <View className="flex-row items-center justify-between mb-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <View className="flex-row items-center gap-3.5">
                <View className="w-12 h-12 rounded-full bg-amber-400/20 items-center justify-center border-2 border-amber-400">
                  <Ionicons name="person" size={24} color="#EAB308" />
                </View>
                <View>
                  <Text className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Sofía Ramírez
                  </Text>
                  <View className="flex-row items-center gap-1 mt-0.5">
                    <Ionicons name="star" size={12} color="#EAB308" />
                    <Text className="text-xs text-amber-500 font-bold">4.9 • Pasajero VIP</Text>
                  </View>
                </View>
              </View>

              <View className="items-end">
                <Text className="text-2xl font-black text-green-500">$14.50</Text>
                <Text className="text-[10px] text-slate-500 font-bold">Pago en Efectivo</Text>
              </View>
            </View>

            {/* Quick Actions */}
            <View className="flex-row gap-3 mb-5">
              <Pressable className={`flex-1 py-3 rounded-2xl border flex-row items-center justify-center gap-2 ${
                isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
              }`}>
                <Ionicons name="call" size={18} color="#3B82F6" />
                <Text className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Llamar</Text>
              </Pressable>
              
              <Pressable className={`flex-1 py-3 rounded-2xl border flex-row items-center justify-center gap-2 ${
                isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
              }`}>
                <Ionicons name="chatbubble" size={18} color="#3B82F6" />
                <Text className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Mensaje</Text>
              </Pressable>
            </View>

            {/* InDrive Action Button */}
            {tripState === 'heading_pickup' && (
              <View className="gap-2.5">
                <Button
                  title="LLEGUÉ AL PUNTO / PASAJERO A BORDO"
                  variant="primary"
                  onPress={() => setTripState('in_trip')}
                  className="py-4.5 rounded-2xl bg-blue-600 shadow-xl shadow-blue-600/30"
                  textClassName="text-white font-black text-xs uppercase tracking-wider"
                />
                <Button
                  title="CANCELAR VIAJE (PASAJERO NO SE PRESENTÓ)"
                  variant="secondary"
                  onPress={() => {
                    setTripState('idle');
                    alert('Viaje cancelado: El pasajero no se presentó');
                  }}
                  className={`py-3.5 rounded-2xl border ${isDark ? 'bg-red-500/10 border-red-500/30' : 'bg-red-50 border-red-200'}`}
                  textClassName="text-red-600 font-bold text-xs"
                />
              </View>
            )}

            {tripState === 'in_trip' && (
              <Button
                title="FINALIZAR VIAJE Y COBRAR ($14.50)"
                variant="primary"
                onPress={() => setTripState('trip_completed')}
                className="py-5 rounded-2xl bg-green-600 shadow-xl shadow-green-600/30"
                textClassName="text-white font-black text-xs uppercase tracking-wider"
              />
            )}

            {tripState === 'trip_completed' && (
              <Button
                title="FINALIZAR Y VOLVER A DISPONIBLE"
                variant="primary"
                onPress={() => {
                  setTripState('idle');
                  setEarningsToday((prev) => prev + 14.50);
                  setTripsCount((prev) => prev + 1);
                }}
                className="py-5 rounded-2xl bg-amber-500 shadow-xl shadow-amber-500/30"
                textClassName="text-slate-950 font-black text-xs uppercase tracking-wider"
              />
            )}
          </View>
        </View>
      )}

    </SafeAreaView>
  );
}
