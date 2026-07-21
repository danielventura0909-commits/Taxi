import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, Image, Modal } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function ClienteDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme, setTheme, profile, updateProfile, activeTrip, startTripSimulation, cancelTrip, updateTripStatus } = useApp();
  const [activeTab, setActiveTab] = useState<'viajar' | 'historial' | 'configuracion'>('viajar');
  const [historyFilter, setHistoryFilter] = useState<'en_curso' | 'finalizados'>('en_curso');

  // Input states
  const [pickup, setPickup] = useState('Zona 10');
  const [destination, setDestination] = useState('Zona 12');
  const [selectedService, setSelectedService] = useState<'standard' | 'premium' | 'shared'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'visa' | 'efectivo'>(profile.preferredPayment);

  // Settings form states
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [emergencyName, setEmergencyName] = useState(profile.emergencyContactName);
  const [emergencyPhone, setEmergencyPhone] = useState(profile.emergencyContactPhone);

  // Modal states
  const [ratingModalVisible, setRatingModalVisible] = useState(false);
  const [stars, setStars] = useState(5);
  const [alertsModalVisible, setAlertsModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [reportText, setReportText] = useState('');

  const isDark = theme === 'dark';

  // Saved / Favorite Addresses
  const savedAddresses = [
    { label: '🏠 Casa', address: 'Zona 14, Avenida Las Américas' },
    { label: '💼 Trabajo', address: 'Zona 10, Edificio Pradera' },
    { label: '🎓 Universidad', address: 'Zona 12, Ciudad Universitaria' },
  ];

  // Ride History
  const [rideHistory, setRideHistory] = useState([
    { id: '1', date: '20 Jul 2026', route: 'Zona 14 ➔ Zona 10', price: '$8.50', payment: 'Visa **** 4242', service: 'Taxi Estándar', status: 'Completado' },
    { id: '2', date: '18 Jul 2026', route: 'Zona 10 ➔ Zona 12', price: '$12.00', payment: 'Efectivo', service: 'Taxi Premium', status: 'Completado' },
    { id: '3', date: '15 Jul 2026', route: 'Zona 12 ➔ Zona 15', price: '$5.00', payment: 'Visa **** 4242', service: 'Colectivo', status: 'Cancelado' },
  ]);

  const services = [
    { id: 'standard', name: 'Taxi Estándar', price: '$8.50', time: '3 min', icon: '🚖', desc: 'Viaje clásico' },
    { id: 'premium', name: 'Taxi Premium', price: '$12.00', time: '5 min', icon: '🚘', desc: 'Autos de lujo' },
    { id: 'shared', name: 'Colectivo / Pool', price: '$5.00', time: '7 min', icon: '🚐', desc: 'Compartido' },
  ];

  useEffect(() => {
    if (activeTrip?.status === 'completed') {
      setRatingModalVisible(true);
    }
  }, [activeTrip?.status]);

  const handleSaveProfile = () => {
    updateProfile({
      name,
      phone,
      email,
      emergencyContactName: emergencyName,
      emergencyContactPhone: emergencyPhone,
      preferredPayment: paymentMethod,
    });
    alert('Configuración guardada exitosamente.');
  };

  const handleSimulate = () => {
    const selectedPrice = services.find(s => s.id === selectedService)?.price || '$8.50';
    startTripSimulation(pickup, destination, selectedPrice);
  };

  const submitRating = () => {
    setRideHistory((prev) => [
      {
        id: String(prev.length + 1),
        date: 'Hoy',
        route: `${activeTrip?.pickup} ➔ ${activeTrip?.destination}`,
        price: activeTrip?.price || '$8.50',
        payment: paymentMethod === 'visa' ? 'Visa **** 4242' : 'Efectivo',
        service: selectedService === 'standard' ? 'Taxi Estándar' : selectedService === 'premium' ? 'Taxi Premium' : 'Colectivo',
        status: 'Completado',
      },
      ...prev,
    ]);
    setRatingModalVisible(false);
    cancelTrip(); 
  };

  const handleSendReport = () => {
    if (!reportText.trim()) return;
    alert('Reporte enviado.');
    setReportText('');
    setReportModalVisible(false);
  };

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
      
      {/* Dynamic Curved Glassmorphism Header - Absolutely positioned to prevent jumping/layout bugs */}
      <View 
        className={`absolute left-0 right-0 px-6 py-6 flex-row justify-between items-center rounded-b-[40px] border-b-2 shadow-2xl z-50 transition-all duration-300 ${
          isDark ? 'border-[#F5C000]/10 bg-[#09090B]' : 'border-slate-200/50 bg-white'
        }`}
        style={{
          top: 0,
          transform: [{ translateY: headerVisible ? 0 : -140 }],
          opacity: headerVisible ? 1 : 0,
        }}
      >
        <View className="flex-row items-center gap-4">
          <Image
            source={{ uri: profile.avatar }}
            className="w-14 h-14 rounded-[24px] border-2 border-taxi shadow-lg shadow-taxi/40"
          />
          <View>
            <Text className="text-[10px] font-black text-taxi tracking-[2px] uppercase">MEMBRESÍA VIP</Text>
            <Text className={`text-lg font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{profile.name}</Text>
          </View>
        </View>

        <Pressable 
          onPress={() => setTheme(isDark ? 'light' : 'dark')}
          className={`px-4 py-2.5 rounded-2xl border-2 ${
            isDark ? 'bg-[#1E293B] border-taxi/40' : 'bg-slate-100 border-slate-300'
          }`}
        >
          <Text className={`text-[10px] font-black tracking-[1.5px] uppercase ${isDark ? 'text-taxi' : 'text-slate-800'}`}>
            {isDark ? '☀️ LIVE' : '🌙 DARK'}
          </Text>
        </Pressable>
      </View>

      {/* Main Scrollable Content - padding top ensures space for absolute header without layout shift */}
      <ScrollView 
        className="flex-1 px-6" 
        contentContainerStyle={{ paddingTop: headerVisible ? 110 : 20 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        
        {/* ==================== TAB 1: VIAJAR (MAPA & SIMULADOR) ==================== */}
        {activeTab === 'viajar' && (
          <View className="gap-6 pb-40">
            {activeTrip && activeTrip.status !== 'completed' && activeTrip.status !== 'canceled' ? (
              <View className="gap-6">
                
                {/* Visual Route Map exactly like Image 2 */}
                <Card className={`overflow-hidden p-0 rounded-[32px] border shadow-2xl ${
                  isDark ? 'bg-[#18181B] border-taxi/30' : 'bg-white border-slate-200'
                }`}>
                  <View className="h-60 bg-[#0F172A] justify-center items-center relative">
                    <View className="absolute inset-0 p-6 justify-between">
                      <View className="bg-taxi self-start px-3.5 py-1.5 rounded-xl shadow-lg">
                        <Text className="text-slate-950 font-black text-[9px] uppercase tracking-[1px]">MONITOR DE VIAJE</Text>
                      </View>
                      
                      <View className="flex-row justify-between items-center gap-4 bg-slate-950/80 p-4 rounded-3xl border border-slate-850">
                        <View className="flex-1">
                          <Text className="text-[8px] font-black text-slate-500 uppercase">ORIGEN</Text>
                          <Text className="text-xs font-black text-white mt-1">📍 {activeTrip.pickup}</Text>
                        </View>
                        <Text className="text-taxi text-xl font-bold">➔</Text>
                        <View className="flex-1 items-end">
                          <Text className="text-[8px] font-black text-slate-500 uppercase">DESTINO</Text>
                          <Text className="text-xs font-black text-white mt-1">🏁 {activeTrip.destination}</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View className="p-6">
                    <View className="flex-row justify-between items-center mb-4">
                      <Text className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Detalles de la Tarifa
                      </Text>
                      <Text className="text-3xl font-black text-taxi">{activeTrip.price}</Text>
                    </View>

                    <View className="flex-row items-center gap-2 mb-6 bg-[#030712] p-4 rounded-2xl border border-slate-850">
                      <Text className="text-xs text-slate-400">Método de Pago:</Text>
                      <Text className="text-xs font-black text-taxi">
                        {paymentMethod === 'visa' ? '💳 Visa **** 4242' : '💵 Efectivo'}
                      </Text>
                    </View>

                    {/* Timeline status indicator like Image 2 */}
                    <View className="gap-6 mb-6 border-l-2 border-taxi/40 ml-3 pl-5 relative">
                      <View className="relative">
                        <View className="absolute -left-[28px] top-1 w-4 h-4 rounded-full bg-taxi border-4 border-[#0B0F19]" />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Solicitud iniciada</Text>
                        <Text className="text-[10px] text-slate-450 mt-0.5">Esperando confirmación de unidades...</Text>
                      </View>

                      <View className="relative">
                        <View className={`absolute -left-[28px] top-1 w-4 h-4 rounded-full border-4 border-[#0B0F19] ${
                          activeTrip.status !== 'searching' ? 'bg-taxi' : 'bg-slate-700'
                        }`} />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {activeTrip.status === 'searching' ? 'Asignando Chofer VIP...' : 'Conductor en camino'}
                        </Text>
                        {activeTrip.driverName && (
                          <Text className="text-[10px] text-taxi font-bold mt-0.5">{activeTrip.driverName} • {activeTrip.vehiclePlate}</Text>
                        )}
                      </View>

                      <View className="relative">
                        <View className={`absolute -left-[28px] top-1 w-4 h-4 rounded-full border-4 border-[#0B0F19] ${
                          activeTrip.status === 'in_transit' ? 'bg-taxi' : 'bg-slate-700'
                        }`} />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Viaje en Curso</Text>
                        <Text className="text-[10px] text-slate-450 mt-0.5">Conducción monitoreada por satélite</Text>
                      </View>
                    </View>

                    <View className="gap-3">
                      <Button
                        title="⚠️ Reportar Incidencia"
                        variant="secondary"
                        onPress={() => setReportModalVisible(true)}
                        className="py-4 rounded-2xl bg-slate-800 text-white border border-slate-700"
                      />
                      <Button
                        title="TERMINAR VIAJE"
                        variant="primary"
                        onPress={() => updateTripStatus('completed')}
                        className="py-4.5 rounded-2xl bg-green-600 shadow-xl shadow-green-600/30"
                        textClassName="text-white font-black"
                      />
                      <Button
                        title="CANCELAR VIAJE"
                        variant="danger"
                        onPress={cancelTrip}
                        className="py-4.5 rounded-2xl"
                        textClassName="font-black"
                      />
                    </View>
                  </View>
                </Card>
              </View>
            ) : (
              // Booking View
              <View className="gap-8">
                
                {/* Gold Card matching Image 1 */}
                <Card className={`shadow-2xl rounded-[36px] border-2 p-6 ${
                  isDark ? 'bg-[#F5C000] border-[#F5C000] shadow-black/80' : 'bg-[#F5C000] border-[#F5C000]'
                }`}>
                  <Text className={`text-xl font-black mb-6 tracking-tight ${isDark ? 'text-slate-950' : 'text-slate-950'}`}>
                    ¿Cuál es tu destino hoy?
                  </Text>
                  
                  <View className="gap-5">
                    <View className="relative">
                      <Text className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1.5 ml-1">Origen</Text>
                      <TextInput
                        value={pickup}
                        onChangeText={setPickup}
                        placeholder="Ingresa origen"
                        placeholderTextColor="#475569"
                        className={`border rounded-2xl px-5 py-4 text-sm font-bold shadow-sm ${
                          isDark ? 'bg-[#09090B] border-[#09090B] text-white focus:border-black' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-black'
                        }`}
                      />
                    </View>
                    <View className="relative">
                      <Text className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1.5 ml-1">Destino</Text>
                      <TextInput
                        value={destination}
                        onChangeText={setDestination}
                        placeholder="Ingresa destino"
                        placeholderTextColor="#475569"
                        className={`border rounded-2xl px-5 py-4 text-sm font-bold shadow-sm ${
                          isDark ? 'bg-[#09090B] border-[#09090B] text-white focus:border-black' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-black'
                        }`}
                      />
                    </View>
                  </View>
                </Card>

                {/* White Card matching Image 1 */}
                <Card className={`shadow-2xl rounded-[36px] border-2 p-6 bg-white border-white shadow-black/40`}>
                  <Text className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">
                    📍 Direcciones Guardadas (VIP)
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3 py-1">
                    {savedAddresses.map((addr, idx) => (
                      <Pressable
                        key={idx}
                        onPress={() => setDestination(addr.label.split(' ')[1] === 'Casa' ? 'Zona 14' : addr.label.split(' ')[1] === 'Trabajo' ? 'Zona 10' : 'Zona 12')}
                        className={`px-5 py-3 rounded-2xl border-2 mr-3 bg-slate-100 border-slate-200`}
                      >
                        <Text className="text-xs font-black text-slate-900">
                          {addr.label}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </Card>

                {/* Payment Method Selector */}
                <View className="gap-3">
                  <Text className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    💳 Métodos de Pago
                  </Text>
                  <View className="flex-row gap-4">
                    <Pressable
                      onPress={() => setPaymentMethod('visa')}
                      className={`flex-1 p-4 rounded-3xl border-2 flex-row items-center justify-center gap-2 ${
                        paymentMethod === 'visa' 
                          ? 'bg-taxi/15 border-taxi' 
                          : isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <Text className="text-lg">💳</Text>
                      <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Visa **** 4242</Text>
                    </Pressable>

                    <Pressable
                      onPress={() => setPaymentMethod('efectivo')}
                      className={`flex-1 p-4 rounded-3xl border-2 flex-row items-center justify-center gap-2 ${
                        paymentMethod === 'efectivo' 
                          ? 'bg-taxi/15 border-taxi' 
                          : isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <Text className="text-lg">💵</Text>
                      <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Efectivo</Text>
                    </Pressable>
                  </View>
                </View>

                {/* Service Pickers */}
                <View className="gap-3">
                  <Text className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    🚗 Servicios Disponibles
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row py-2">
                    {services.map((service) => (
                      <Pressable
                        key={service.id}
                        onPress={() => setSelectedService(service.id as any)}
                        className={`p-5 rounded-[28px] border-2 mr-4 w-44 justify-between ${
                          selectedService === service.id
                            ? 'bg-taxi/15 border-taxi shadow-lg'
                            : isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                        }`}
                      >
                        <Text className="text-4xl mb-4">{service.icon}</Text>
                        <View>
                          <Text className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{service.name}</Text>
                          <Text className="text-[10px] text-slate-500 mt-0.5">{service.desc}</Text>
                          <View className="flex-row justify-between items-center mt-4">
                            <Text className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>{service.price}</Text>
                            <Text className="text-[9px] font-bold text-taxi">{service.time}</Text>
                          </View>
                        </View>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>

                <View className="mb-12">
                  <Button
                    title="INICIAR VIAJE SIMULADO"
                    onPress={handleSimulate}
                    className="w-full bg-taxi rounded-3xl py-5 shadow-2xl shadow-taxi/35"
                    textClassName="text-slate-950 font-black text-sm uppercase tracking-widest"
                  />
                </View>
              </View>
            )}
          </View>
        )}

        {/* ==================== TAB 2: HISTORIAL DE VIAJES (FILTERS) ==================== */}
        {activeTab === 'historial' && (
          <View className="gap-4 pb-40">
            <Text className={`text-2xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Historial de Viajes
            </Text>

            <View className="flex-row bg-slate-100 dark:bg-[#18181B] p-2 rounded-2xl mb-4 border-2 border-slate-200 dark:border-slate-800">
              <Pressable
                onPress={() => setHistoryFilter('en_curso')}
                className={`flex-1 py-3 rounded-xl items-center ${historyFilter === 'en_curso' ? 'bg-taxi' : ''}`}
              >
                <Text className={`text-xs font-black ${historyFilter === 'en_curso' ? 'text-slate-950' : 'text-slate-550'}`}>
                  EN CURSO
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setHistoryFilter('finalizados')}
                className={`flex-1 py-3 rounded-xl items-center ${historyFilter === 'finalizados' ? 'bg-taxi' : ''}`}
              >
                <Text className={`text-xs font-black ${historyFilter === 'finalizados' ? 'text-slate-950' : 'text-slate-550'}`}>
                  FINALIZADOS
                </Text>
              </Pressable>
            </View>

            {historyFilter === 'en_curso' ? (
              <View className="gap-4">
                {activeTrip && activeTrip.status !== 'completed' && activeTrip.status !== 'canceled' ? (
                  <Card className={`shadow-2xl border-2 ${isDark ? 'bg-[#18181B] border-taxi/30' : 'bg-white border-slate-200'}`}>
                    <View className="flex-row justify-between items-center mb-3">
                      <View>
                        <Text className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {activeTrip.pickup} ➔ {activeTrip.destination}
                        </Text>
                        <Text className="text-xs text-taxi mt-1 font-bold">Estado: {activeTrip.status.toUpperCase()}</Text>
                      </View>
                      <Text className="text-xl font-black text-taxi">{activeTrip.price}</Text>
                    </View>
                    
                    <View className="flex-row gap-3 mt-4">
                      <Button
                        title="Ver en el Mapa"
                        variant="secondary"
                        onPress={() => setActiveTab('viajar')}
                        className="flex-grow py-3 rounded-xl bg-slate-800"
                        textClassName="text-xs font-bold"
                      />
                      <Button
                        title="Cancelar Viaje"
                        variant="danger"
                        onPress={cancelTrip}
                        className="flex-grow py-3 rounded-xl"
                        textClassName="text-xs font-bold"
                      />
                    </View>
                  </Card>
                ) : (
                  <Text className={`text-sm text-center py-8 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    No tienes ningún viaje en curso actualmente.
                  </Text>
                )}
              </View>
            ) : (
              <View className="gap-4">
                {rideHistory.map((history) => (
                  <Card key={history.id} className={`shadow-md border ${isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}`}>
                    <View className="flex-row justify-between items-center mb-3">
                      <Text className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{history.route}</Text>
                      <Text className="text-taxi font-black">{history.price}</Text>
                    </View>
                    <View className="flex-row justify-between items-center text-xs text-slate-450">
                      <Text className="text-xs text-slate-400">{history.date} • {history.service}</Text>
                      <View className="flex-row items-center gap-2">
                        <Text className="text-xs text-slate-400">{history.payment}</Text>
                        <View className={`px-2 py-0.5 rounded-full ${
                          history.status === 'Completado' ? 'bg-green-100 dark:bg-green-950/40' : 'bg-red-100 dark:bg-red-950/40'
                        }`}>
                          <Text className={`text-[9px] font-bold ${history.status === 'Completado' ? 'text-green-600' : 'text-red-600'}`}>
                            {history.status.toUpperCase()}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </Card>
                ))}
              </View>
            )}
          </View>
        )}

        {/* ==================== TAB 3: CONFIGURACIONES (COMPLETE PROFILE) ==================== */}
        {activeTab === 'configuracion' && (
          <View className="gap-6 pb-40">
            <View className="flex-row justify-between items-center">
              <Text className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Ajustes
              </Text>
              
              <Pressable 
                onPress={() => setAlertsModalVisible(true)}
                className={`p-3 rounded-full relative border-2 ${
                  isDark ? 'bg-[#18181B] border-slate-850' : 'bg-white border-slate-200'
                }`}
              >
                <Text className="text-lg">🔔</Text>
                <View className="absolute top-1.5 right-1.5 w-4 h-4 bg-taxi rounded-full items-center justify-center shadow-md">
                  <Text className="text-[9px] font-black text-slate-950">2</Text>
                </View>
              </Pressable>
            </View>

            <Card className={`shadow-2xl rounded-[36px] border-2 ${isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}`}>
              <View className="items-center mb-6">
                <Image source={{ uri: profile.avatar }} className="w-24 h-24 rounded-[32px] mb-3 border-2 border-taxi shadow-lg" />
                <Text className={`font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>{profile.name}</Text>
                <Text className="text-xs text-slate-500">{profile.email}</Text>
              </View>

              <View className="gap-4 mb-6">
                <View>
                  <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">Nombre Completo</Text>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    className={`border rounded-2xl px-4 py-3 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>

                <View>
                  <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">Número de Teléfono</Text>
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    className={`border rounded-2xl px-4 py-3 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>

                <View>
                  <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">Correo Electrónico</Text>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    className={`border rounded-2xl px-4 py-3 text-sm font-bold ${
                      isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </View>

                <View className="border-t border-slate-250 dark:border-slate-800/60 my-2 pt-4">
                  <Text className="text-xs font-black text-taxi uppercase tracking-widest mb-3">🚨 Contacto de Emergencia</Text>
                  <View className="gap-3">
                    <View>
                      <Text className="text-[10px] font-black text-slate-400 uppercase mb-1">Nombre</Text>
                      <TextInput
                        value={emergencyName}
                        onChangeText={setEmergencyName}
                        className={`border rounded-2xl px-4 py-3 text-sm font-bold ${
                          isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </View>
                    <View>
                      <Text className="text-[10px] font-black text-slate-400 uppercase mb-1">Teléfono</Text>
                      <TextInput
                        value={emergencyPhone}
                        onChangeText={setEmergencyPhone}
                        keyboardType="phone-pad"
                        className={`border rounded-2xl px-4 py-3 text-sm font-bold ${
                          isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </View>
                  </View>
                </View>
              </View>

              <Button
                title="GUARDAR CONFIGURACIÓN"
                onPress={handleSaveProfile}
                className="w-full bg-taxi py-4 rounded-2xl shadow-xl shadow-taxi/20"
                textClassName="text-slate-950 font-bold"
              />
            </Card>

            <View className="mb-12">
              <Button
                title="CERRAR SESIÓN"
                variant="secondary"
                onPress={() => router.replace('/')}
                className="mt-4 py-4 rounded-2xl bg-slate-900 border border-slate-850 text-white"
              />
            </View>
          </View>
        )}

      </ScrollView>

      {/* ==================== ALERTS MODAL ==================== */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={alertsModalVisible}
        onRequestClose={() => setAlertsModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/75 px-6">
          <Card className={`w-full max-w-sm p-6 border-2 ${isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}`}>
            <View className="flex-row justify-between items-center mb-4">
              <Text className={`text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Alertas de Actividad</Text>
              <Pressable onPress={() => setAlertsModalVisible(false)}>
                <Text className="text-sm font-bold text-slate-400">Cerrar</Text>
              </Pressable>
            </View>

            <ScrollView className="max-h-72">
              <View className="gap-3">
                {[
                  { title: '📦 Viaje en camino', desc: 'El conductor se aproxima a tu ruta.', time: 'Hace 3h', icon: '🚕' },
                  { title: '✅ Pago Procesado', desc: 'Se ha cargado con éxito $8.50 a tu Visa.', time: 'Ayer', icon: '💳' },
                ].map((noti, idx) => (
                  <View key={idx} className="border-b border-slate-100 dark:border-slate-800/40 pb-3">
                    <View className="flex-row items-center justify-between mb-1">
                      <Text className={`font-bold text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>{noti.title}</Text>
                      <Text className="text-[9px] text-slate-400">{noti.time}</Text>
                    </View>
                    <Text className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{noti.desc}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          </Card>
        </View>
      </Modal>

      {/* ==================== INCIDENT REPORT MODAL ==================== */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={reportModalVisible}
        onRequestClose={() => setReportModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/75 px-6">
          <Card className={`w-full max-w-sm p-6 border-2 ${isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}`}>
            <View className="flex-row justify-between items-center mb-4">
              <Text className={`text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Reportar Incidencia</Text>
              <Pressable onPress={() => setReportModalVisible(false)}>
                <Text className="text-sm font-bold text-slate-400">Cerrar</Text>
              </Pressable>
            </View>

            <View className="gap-4">
              <TextInput
                value={reportText}
                onChangeText={setReportText}
                placeholder="Escribe tu reporte aquí..."
                placeholderTextColor="#6B7280"
                multiline
                numberOfLines={4}
                className={`border rounded-xl px-4 py-3 text-sm h-28 ${
                  isDark ? 'bg-[#09090B] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
              <Button
                title="ENVIAR REPORTE"
                onPress={handleSendReport}
                className="bg-red-600 rounded-xl py-3"
                textClassName="text-white font-bold"
              />
            </View>
          </Card>
        </View>
      </Modal>

      {/* ==================== TRIP COMPLETED & RATING MODAL ==================== */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={ratingModalVisible}
        onRequestClose={() => setRatingModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/75 px-6">
          <Card className={`w-full max-w-sm p-6 items-center border-2 ${isDark ? 'bg-[#18181B] border-slate-800' : 'bg-white border-slate-200'}`}>
            <Text className="text-4xl mb-2">🎉</Text>
            <Text className={`text-xl font-black mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              ¡Viaje Exitoso!
            </Text>
            <Text className={`text-sm text-center mb-6 ${isDark ? 'text-slate-450' : 'text-slate-500'}`}>
              Has llegado a tu destino. ¿Cómo calificarías al conductor?
            </Text>

            {/* Stars Selector */}
            <View className="flex-row gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <Pressable key={star} onPress={() => setStars(star)}>
                  <Text className={`text-3xl ${star <= stars ? 'text-taxi' : 'text-slate-400'}`}>
                    ★
                  </Text>
                </Pressable>
              ))}
            </View>

            <Button
              title="ENVIAR CALIFICACIÓN"
              onPress={submitRating}
              className="w-full bg-taxi py-3.5 rounded-2xl"
              textClassName="text-slate-950 font-black"
            />
          </Card>
        </View>
      </Modal>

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
        <Pressable onPress={() => setActiveTab('viajar')} className="items-center flex-1">
          <Text className="text-2xl">🗺️</Text>
          <Text className={`text-[10px] font-black mt-1 ${activeTab === 'viajar' ? 'text-taxi' : 'text-slate-400'}`}>
            Viajar
          </Text>
        </Pressable>

        <Pressable onPress={() => setActiveTab('historial')} className="items-center flex-1">
          <Text className="text-2xl">📜</Text>
          <Text className={`text-[10px] font-black mt-1 ${activeTab === 'historial' ? 'text-taxi' : 'text-slate-400'}`}>
            Historial
          </Text>
        </Pressable>

        <Pressable onPress={() => setActiveTab('configuracion')} className="items-center flex-1">
          <Text className="text-2xl">⚙️</Text>
          <Text className={`text-[10px] font-black mt-1 ${activeTab === 'configuracion' ? 'text-taxi' : 'text-slate-400'}`}>
            Ajustes
          </Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}
