import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, Image, Modal } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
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
    { label: 'Casa', address: 'Zona 14, Avenida Las Américas', icon: 'home-outline' },
    { label: 'Trabajo', address: 'Zona 10, Edificio Pradera', icon: 'briefcase-outline' },
    { label: 'Universidad', address: 'Zona 12, Ciudad Universitaria', icon: 'school-outline' },
  ];

  // Ride History
  const [rideHistory, setRideHistory] = useState([
    { id: '1', date: '20 Jul 2026', route: 'Zona 14 -> Zona 10', price: '$8.50', payment: 'Visa **** 4242', service: 'Taxi Estándar', status: 'Completado' },
    { id: '2', date: '18 Jul 2026', route: 'Zona 10 -> Zona 12', price: '$12.00', payment: 'Efectivo', service: 'Taxi Premium', status: 'Completado' },
    { id: '3', date: '15 Jul 2026', route: 'Zona 12 -> Zona 15', price: '$5.00', payment: 'Visa **** 4242', service: 'Colectivo', status: 'Cancelado' },
  ]);

  const services = [
    { id: 'standard', name: 'Taxi Estándar', price: '$8.50', time: '3 min', icon: 'car-outline', desc: 'Viaje clásico' },
    { id: 'premium', name: 'Taxi Premium', price: '$12.00', time: '5 min', icon: 'car-sport-outline', desc: 'Autos de lujo' },
    { id: 'shared', name: 'Colectivo / Pool', price: '$5.00', time: '7 min', icon: 'bus-outline', desc: 'Compartido' },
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
        route: `${activeTrip?.pickup} -> ${activeTrip?.destination}`,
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
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-[#0C0E17]' : 'bg-[#F8FAFC]'}`} edges={['top', 'left', 'right']}>
      
      {/* Fixed Stable Header */}
      <View 
        className={`px-6 py-4 flex-row justify-between items-center border-b shadow-sm z-10 ${
          isDark ? 'border-slate-800 bg-[#0C0E17]' : 'border-slate-200 bg-white'
        }`}
      >
        <View className="flex-row items-center gap-3.5">
          <Image
            source={{ uri: profile.avatar }}
            className="w-11 h-11 rounded-full border-2 border-amber-400"
          />
          <View>
            <Text className="text-[9px] font-black text-amber-500 tracking-wider uppercase">Membresía VIP</Text>
            <Text className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{profile.name}</Text>
          </View>
        </View>

        <Pressable 
          onPress={() => setTheme(isDark ? 'light' : 'dark')}
          className={`px-3 py-2 rounded-2xl flex-row items-center gap-1.5 ${
            isDark ? 'bg-slate-800 border border-slate-700' : 'bg-slate-100 border border-slate-200'
          }`}
        >
          <Ionicons name={isDark ? 'sunny' : 'moon'} size={16} color={isDark ? '#FACC15' : '#475569'} />
          <Text className={`text-xs font-bold ${isDark ? 'text-amber-400' : 'text-slate-700'}`}>
            {isDark ? 'LIVE' : 'DARK'}
          </Text>
        </Pressable>
      </View>

      {/* Main Scrollable Content */}
      <ScrollView 
        className="flex-1 px-6" 
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        
        {/* ==================== TAB 1: VIAJAR (MAPA & SIMULADOR) ==================== */}
        {activeTab === 'viajar' && (
          <View className="gap-6 pb-4">
            {activeTrip && activeTrip.status !== 'completed' && activeTrip.status !== 'canceled' ? (
              <View className="gap-6">
                
                {/* Visual Route Map */}
                <Card className={`overflow-hidden p-0 rounded-[32px] border shadow-2xl ${
                  isDark ? 'bg-[#161F30] border-taxi/30' : 'bg-white border-slate-200'
                }`}>
                  <View className={`h-60 justify-center items-center relative ${isDark ? 'bg-[#0F172A]' : 'bg-slate-100 border-b border-slate-200'}`}>
                    <View className="absolute inset-0 p-6 justify-between">
                      <View className="bg-amber-400 self-start px-3.5 py-1.5 rounded-xl shadow-lg">
                        <Text className="text-slate-950 font-black text-[9px] uppercase tracking-[1px]">MONITOR DE VIAJE</Text>
                      </View>
                      
                      <View className={`flex-row justify-between items-center gap-4 p-4 rounded-3xl border ${
                        isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                      }`}>
                        <View className="flex-1">
                          <Text className="text-[8px] font-black text-slate-500 uppercase">ORIGEN</Text>
                          <View className="flex-row items-center gap-1 mt-1">
                            <Ionicons name="location" size={14} color="#22C55E" />
                            <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{activeTrip.pickup}</Text>
                          </View>
                        </View>
                        <Ionicons name="arrow-forward" size={16} color="#EAB308" />
                        <View className="flex-1 items-end">
                          <Text className="text-[8px] font-black text-slate-500 uppercase">DESTINO</Text>
                          <View className="flex-row items-center gap-1 mt-1">
                            <Ionicons name="flag" size={14} color="#EF4444" />
                            <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{activeTrip.destination}</Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View className="p-6">
                    <View className="flex-row justify-between items-center mb-4">
                      <Text className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Detalles de la Tarifa
                      </Text>
                      <Text className="text-3xl font-black text-amber-500">{activeTrip.price}</Text>
                    </View>

                    <View className={`flex-row items-center gap-2 mb-6 p-4 rounded-2xl border ${
                      isDark ? 'bg-[#030712] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <Text className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Método de Pago:</Text>
                      <View className="flex-row items-center gap-1">
                        <Ionicons name={paymentMethod === 'visa' ? 'card' : 'cash'} size={16} color="#EAB308" />
                        <Text className="text-xs font-black text-amber-500">
                          {paymentMethod === 'visa' ? 'Visa **** 4242' : 'Efectivo'}
                        </Text>
                      </View>
                    </View>

                    {/* Timeline status indicator */}
                    <View className="gap-6 mb-6 border-l-2 border-amber-500/40 ml-3 pl-5 relative">
                      <View className="relative">
                        <View className="absolute -left-[28px] top-1 w-4 h-4 rounded-full bg-amber-400 border-4 border-slate-900" />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Solicitud iniciada</Text>
                        <Text className="text-[10px] text-slate-500 mt-0.5">Esperando confirmación de unidades...</Text>
                      </View>

                      <View className="relative">
                        <View className={`absolute -left-[28px] top-1 w-4 h-4 rounded-full border-4 border-slate-900 ${
                          activeTrip.status !== 'searching' ? 'bg-amber-400' : 'bg-slate-700'
                        }`} />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {activeTrip.status === 'searching' ? 'Asignando Chofer VIP...' : 'Conductor en camino'}
                        </Text>
                        {activeTrip.driverName && (
                          <Text className="text-[10px] text-amber-500 font-bold mt-0.5">{activeTrip.driverName} • {activeTrip.vehiclePlate}</Text>
                        )}
                      </View>

                      <View className="relative">
                        <View className={`absolute -left-[28px] top-1 w-4 h-4 rounded-full border-4 border-slate-900 ${
                          activeTrip.status === 'in_transit' ? 'bg-amber-400' : 'bg-slate-700'
                        }`} />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Viaje en Curso</Text>
                        <Text className="text-[10px] text-slate-500 mt-0.5">Conducción monitoreada por satélite</Text>
                      </View>
                    </View>

                    <View className="gap-3">
                      <Button
                        title="Reportar Incidencia"
                        variant="secondary"
                        onPress={() => setReportModalVisible(true)}
                        className={`py-4 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'}`}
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
                
                {/* Gold Card */}
                <Card className={`shadow-2xl rounded-[36px] border-2 p-6 ${
                  isDark ? 'bg-[#F5C000] border-[#F5C000] shadow-black/80' : 'bg-amber-400 border-amber-400'
                }`}>
                  <Text className="text-xl font-black mb-6 tracking-tight text-slate-950">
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
                          isDark ? 'bg-[#0C0E17] border-[#0C0E17] text-white' : 'bg-white border-slate-200 text-slate-900'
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
                          isDark ? 'bg-[#0C0E17] border-[#0C0E17] text-white' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                    </View>
                  </View>
                </Card>

                {/* Saved Addresses Card */}
                <Card className={`shadow-xl rounded-[36px] border-2 p-6 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <View className="flex-row items-center gap-2 mb-3">
                    <Ionicons name="bookmark" size={16} color="#EAB308" />
                    <Text className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Direcciones Guardadas (VIP)
                    </Text>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3 py-1">
                    {savedAddresses.map((addr, idx) => (
                      <Pressable
                        key={idx}
                        onPress={() => setDestination(addr.label === 'Casa' ? 'Zona 14' : addr.label === 'Trabajo' ? 'Zona 10' : 'Zona 12')}
                        className={`px-4 py-3 rounded-2xl border mr-3 flex-row items-center gap-2 ${
                          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
                        }`}
                      >
                        <Ionicons name={addr.icon as any} size={16} color="#EAB308" />
                        <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {addr.label}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </Card>

                {/* Payment Method Selector */}
                <View className="gap-3">
                  <View className="flex-row items-center gap-2">
                    <Ionicons name="card-outline" size={16} color="#EAB308" />
                    <Text className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Métodos de Pago
                    </Text>
                  </View>
                  <View className="flex-row gap-4">
                    <Pressable
                      onPress={() => setPaymentMethod('visa')}
                      className={`flex-1 p-4 rounded-3xl border-2 flex-row items-center justify-center gap-2 ${
                        paymentMethod === 'visa' 
                          ? 'bg-amber-500/15 border-amber-500' 
                          : isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <Ionicons name="card" size={20} color={paymentMethod === 'visa' ? '#EAB308' : '#3B82F6'} />
                      <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Visa **** 4242</Text>
                    </Pressable>

                    <Pressable
                      onPress={() => setPaymentMethod('efectivo')}
                      className={`flex-1 p-4 rounded-3xl border-2 flex-row items-center justify-center gap-2 ${
                        paymentMethod === 'efectivo' 
                          ? 'bg-amber-500/15 border-amber-500' 
                          : isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <Ionicons name="cash" size={20} color={paymentMethod === 'efectivo' ? '#EAB308' : '#22C55E'} />
                      <Text className={`text-xs font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Efectivo</Text>
                    </Pressable>
                  </View>
                </View>

                {/* Service Pickers */}
                <View className="gap-3">
                  <View className="flex-row items-center gap-2">
                    <Ionicons name="car-outline" size={16} color="#EAB308" />
                    <Text className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Servicios Disponibles
                    </Text>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row py-2">
                    {services.map((service) => (
                      <Pressable
                        key={service.id}
                        onPress={() => setSelectedService(service.id as any)}
                        className={`p-5 rounded-[28px] border-2 mr-4 w-44 justify-between ${
                          selectedService === service.id
                            ? 'bg-amber-500/15 border-amber-500 shadow-lg'
                            : isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                        }`}
                      >
                        <View className="mb-3">
                          <Ionicons 
                            name={service.icon as any} 
                            size={32} 
                            color={selectedService === service.id ? '#EAB308' : isDark ? '#E2E8F0' : '#0F172A'} 
                          />
                        </View>
                        <View>
                          <Text className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{service.name}</Text>
                          <Text className="text-[10px] text-slate-500 mt-0.5">{service.desc}</Text>
                          <View className="flex-row justify-between items-center mt-4">
                            <Text className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>{service.price}</Text>
                            <Text className="text-[9px] font-bold text-amber-500">{service.time}</Text>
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
                    className="w-full bg-amber-500 rounded-3xl py-5 shadow-2xl shadow-amber-500/35"
                    textClassName="text-slate-950 font-black text-sm uppercase tracking-widest"
                  />
                </View>
              </View>
            )}
          </View>
        )}

        {/* ==================== TAB 2: HISTORIAL DE VIAJES (FILTERS) ==================== */}
        {activeTab === 'historial' && (
          <View className="gap-4 pb-4">
            <Text className={`text-2xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Historial de Viajes
            </Text>

            <View className={`flex-row p-1.5 rounded-2xl mb-4 border-2 ${
              isDark ? 'bg-[#18181B] border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <Pressable
                onPress={() => setHistoryFilter('en_curso')}
                className={`flex-1 py-3 rounded-xl items-center ${historyFilter === 'en_curso' ? 'bg-amber-400' : ''}`}
              >
                <Text className={`text-xs font-black ${historyFilter === 'en_curso' ? 'text-slate-950' : isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  EN CURSO
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setHistoryFilter('finalizados')}
                className={`flex-1 py-3 rounded-xl items-center ${historyFilter === 'finalizados' ? 'bg-amber-400' : ''}`}
              >
                <Text className={`text-xs font-black ${historyFilter === 'finalizados' ? 'text-slate-950' : isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  FINALIZADOS
                </Text>
              </Pressable>
            </View>

            {historyFilter === 'en_curso' ? (
              <View className="gap-4">
                {activeTrip && activeTrip.status !== 'completed' && activeTrip.status !== 'canceled' ? (
                  <Card className={`shadow-2xl border-2 ${isDark ? 'bg-[#161F30] border-amber-500/30' : 'bg-white border-slate-200'}`}>
                    <View className="flex-row justify-between items-center mb-3">
                      <View>
                        <Text className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {activeTrip.pickup} -> {activeTrip.destination}
                        </Text>
                        <Text className="text-xs text-amber-500 mt-1 font-bold">Estado: {activeTrip.status.toUpperCase()}</Text>
                      </View>
                      <Text className="text-xl font-black text-amber-500">{activeTrip.price}</Text>
                    </View>
                    
                    <View className="flex-row gap-3 mt-4">
                      <Button
                        title="Ver en el Mapa"
                        variant="secondary"
                        onPress={() => setActiveTab('viajar')}
                        className={`flex-grow py-3 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}
                        textClassName={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}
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
                  <Text className={`text-sm text-center py-8 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                    No tienes ningún viaje en curso actualmente.
                  </Text>
                )}
              </View>
            ) : (
              <View className="gap-4">
                {rideHistory.map((history) => (
                  <Card key={history.id} className={`shadow-md border ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
                    <View className="flex-row justify-between items-center mb-3">
                      <Text className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{history.route}</Text>
                      <Text className="text-amber-500 font-black">{history.price}</Text>
                    </View>
                    <View className="flex-row justify-between items-center text-xs">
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
          <View className="gap-6 pb-4">
            <View className="flex-row justify-between items-center">
              <Text className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Ajustes
              </Text>
              
              <Pressable 
                onPress={() => setAlertsModalVisible(true)}
                className={`p-3 rounded-full relative border-2 ${
                  isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <Ionicons name="notifications" size={20} color={isDark ? '#FFF' : '#0F172A'} />
                <View className="absolute top-1.5 right-1.5 w-4 h-4 bg-amber-400 rounded-full items-center justify-center shadow-md">
                  <Text className="text-[9px] font-black text-slate-950">2</Text>
                </View>
              </Pressable>
            </View>

            <Card className={`shadow-2xl rounded-[36px] border-2 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
              <View className="items-center mb-6">
                <Image source={{ uri: profile.avatar }} className="w-24 h-24 rounded-[32px] mb-3 border-2 border-amber-400 shadow-lg" />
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

                <View className="border-t border-slate-200 dark:border-slate-800/60 my-2 pt-4">
                  <View className="flex-row items-center gap-2 mb-3">
                    <Ionicons name="warning-outline" size={16} color="#EAB308" />
                    <Text className="text-xs font-black text-amber-500 uppercase tracking-widest">Contacto de Emergencia</Text>
                  </View>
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
                className="w-full bg-amber-500 py-4 rounded-2xl shadow-xl shadow-amber-500/20"
                textClassName="text-slate-950 font-bold"
              />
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

      {/* ==================== ALERTS MODAL ==================== */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={alertsModalVisible}
        onRequestClose={() => setAlertsModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/75 px-6">
          <Card className={`w-full max-w-sm p-6 border-2 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
            <View className="flex-row justify-between items-center mb-4">
              <Text className={`text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Alertas de Actividad</Text>
              <Pressable onPress={() => setAlertsModalVisible(false)}>
                <Text className="text-sm font-bold text-slate-400">Cerrar</Text>
              </Pressable>
            </View>

            <ScrollView className="max-h-72">
              <View className="gap-3">
                {[
                  { title: 'Viaje en camino', desc: 'El conductor se aproxima a tu ruta.', time: 'Hace 3h', icon: 'car-outline' },
                  { title: 'Pago Procesado', desc: 'Se ha cargado con éxito $8.50 a tu Visa.', time: 'Ayer', icon: 'card-outline' },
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
          <Card className={`w-full max-w-sm p-6 border-2 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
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
                  isDark ? 'bg-[#0C0E17] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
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
          <Card className={`w-full max-w-sm p-6 items-center border-2 ${isDark ? 'bg-[#161F30] border-slate-800' : 'bg-white border-slate-200'}`}>
            <View className="w-14 h-14 rounded-full bg-green-500/20 items-center justify-center mb-3">
              <Ionicons name="checkmark-circle" size={40} color="#22C55E" />
            </View>
            <Text className={`text-xl font-black mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              ¡Viaje Exitoso!
            </Text>
            <Text className={`text-sm text-center mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Has llegado a tu destino. ¿Cómo calificarías al conductor?
            </Text>

            {/* Stars Selector */}
            <View className="flex-row gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <Pressable key={star} onPress={() => setStars(star)}>
                  <Ionicons 
                    name={star <= stars ? 'star' : 'star-outline'} 
                    size={28} 
                    color={star <= stars ? '#EAB308' : '#94A3B8'} 
                  />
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
        className={`absolute left-5 right-5 rounded-full border flex-row justify-around py-2 px-2 items-center shadow-xl ${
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
          onPress={() => setActiveTab('viajar')} 
          className={`items-center flex-1 py-2 px-2 rounded-full flex-row justify-center gap-1.5 ${
            activeTab === 'viajar' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'viajar' ? 'navigate' : 'navigate-outline'} 
            size={19} 
            color={activeTab === 'viajar' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'viajar' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Viajar
          </Text>
        </Pressable>

        <Pressable 
          onPress={() => setActiveTab('historial')} 
          className={`items-center flex-1 py-2 px-2 rounded-full flex-row justify-center gap-1.5 ${
            activeTab === 'historial' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'historial' ? 'time' : 'time-outline'} 
            size={19} 
            color={activeTab === 'historial' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'historial' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Historial
          </Text>
        </Pressable>

        <Pressable 
          onPress={() => setActiveTab('configuracion')} 
          className={`items-center flex-1 py-2 px-2 rounded-full flex-row justify-center gap-1.5 ${
            activeTab === 'configuracion' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'configuracion' ? 'settings' : 'settings-outline'} 
            size={19} 
            color={activeTab === 'configuracion' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'configuracion' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Ajustes
          </Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}
