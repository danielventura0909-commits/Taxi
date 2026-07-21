import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, TextInput } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface Employee {
  id: string;
  name: string;
  avatar: string;
  status: 'active' | 'offline';
  vehicle: {
    plate: string;
    model: string;
    color: string;
  };
  totalEarnings: number;
  adminCut: number; // Earnings generated for the admin
  rating: number;
  tripsCount: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme, setTheme } = useApp();
  const [activeTab, setActiveTab] = useState<'resumen' | 'empleados'>('resumen');
  
  const isDark = theme === 'dark';

  // Mock employee data
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: '1',
      name: 'Mario Gómez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
      status: 'active',
      vehicle: { plate: 'P-582DKA', model: 'Toyota Prius Hybrid', color: 'Blanco' },
      totalEarnings: 1540.00,
      adminCut: 308.00, // 20% commission
      rating: 4.9,
      tripsCount: 48,
    },
    {
      id: '2',
      name: 'Andrea Ruiz',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
      status: 'active',
      vehicle: { plate: 'P-124FKS', model: 'Hyundai Accent', color: 'Gris' },
      totalEarnings: 1210.50,
      adminCut: 242.10,
      rating: 4.7,
      tripsCount: 39,
    },
    {
      id: '3',
      name: 'Roberto Valdés',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80',
      status: 'offline',
      vehicle: { plate: 'P-941BMS', model: 'Nissan Sentra', color: 'Azul' },
      totalEarnings: 980.00,
      adminCut: 196.00,
      rating: 4.8,
      tripsCount: 31,
    },
  ]);

  const stats = [
    { title: 'Ingresos Totales', value: '$12,450.00', icon: 'cash-outline', change: '+12.5%' },
    { title: 'Conductores Activos', value: '42 / 50', icon: 'car-outline', change: '84% ocupación' },
    { title: 'Viajes Realizados', value: '382', icon: 'map-outline', change: '+8.3%' },
    { title: 'Incidencias Activas', value: '3', icon: 'warning-outline', change: 'Atención req.' },
  ];

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-[#0C0E17]' : 'bg-slate-50'}`} edges={['top', 'left', 'right']}>
      
      {/* Header */}
      <View className={`px-6 py-4 flex-row justify-between items-center border-b ${
        isDark ? 'border-slate-800 bg-[#0C0E17]' : 'border-slate-200 bg-white'
      }`}>
        <View>
          <Text className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Consola de Operaciones</Text>
          <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Administrador</Text>
        </View>

        <View className="flex-row items-center gap-3">
          <Pressable 
            onPress={() => setTheme(isDark ? 'light' : 'dark')}
            className={`p-2.5 rounded-2xl flex-row items-center gap-1.5 ${isDark ? 'bg-slate-800' : 'bg-slate-100 border border-slate-200'}`}
          >
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={16} color={isDark ? '#FACC15' : '#475569'} />
            <Text className={`text-xs font-bold ${isDark ? 'text-amber-400' : 'text-slate-700'}`}>
              {isDark ? 'Live' : 'Dark'}
            </Text>
          </Pressable>
          <Button
            title="Salir"
            variant="secondary"
            onPress={() => router.replace('/')}
            className="py-2 px-3.5 rounded-xl"
          />
        </View>
      </View>

      {/* Main Content Area */}
      <ScrollView className="flex-1 px-6 py-4">
        
        {/* ==================== TAB 1: RESUMEN GENERAL ==================== */}
        {activeTab === 'resumen' && (
          <View className="gap-6 pb-24">
            <View className="flex-row flex-wrap gap-4">
              {stats.map((stat, i) => (
                <Card key={i} className={`flex-1 min-w-[45%] p-4 ${isDark ? 'bg-[#161F30] border-slate-800/80' : 'bg-white border-slate-200'}`}>
                  <View className="mb-2">
                    <Ionicons name={stat.icon as any} size={24} color="#EAB308" />
                  </View>
                  <Text className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {stat.title}
                  </Text>
                  <Text className={`text-xl font-black mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {stat.value}
                  </Text>
                  <Text className="text-xs text-green-600 dark:text-green-400 font-semibold mt-2">
                    {stat.change}
                  </Text>
                </Card>
              ))}
            </View>

            {/* Recent incidents list */}
            <Card title="Incidentes Recientes" className={isDark ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'}>
              <View className="gap-3">
                {[
                  { id: '1', driver: 'Mario Gómez', msg: 'Botón de pánico (SOS) probado', time: 'Hace 5m', severity: 'danger' },
                  { id: '2', driver: 'Andrea Ruiz', msg: 'Desvío de ruta detectado', time: 'Hace 20m', severity: 'warning' },
                ].map((alert) => (
                  <View key={alert.id} className="flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800/40 pb-3">
                    <View className="flex-1 pr-4">
                      <Text className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{alert.driver}</Text>
                      <Text className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{alert.msg}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-xs text-slate-400">{alert.time}</Text>
                      <View className={`px-2 py-0.5 rounded-full mt-1.5 ${
                        alert.severity === 'danger' ? 'bg-red-100 dark:bg-red-950/40' : 'bg-amber-100 dark:bg-amber-950/40'
                      }`}>
                        <Text className={`text-[10px] font-bold ${alert.severity === 'danger' ? 'text-red-600' : 'text-amber-600'}`}>
                          {alert.severity.toUpperCase()}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </Card>
          </View>
        )}

        {/* ==================== TAB 2: GESTION DE EMPLEADOS ==================== */}
        {activeTab === 'empleados' && (
          <View className="gap-6 pb-24">
            <View className="flex-row justify-between items-center">
              <Text className={`text-xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Control de Empleados
              </Text>
              <Button
                title="+ Agregar"
                onPress={() => alert('Función para agregar nuevo conductor')}
                className="py-1.5 px-3 bg-taxi"
                textClassName="text-slate-950 text-xs font-bold"
              />
            </View>

            <View className="gap-4">
              {employees.map((emp) => (
                <Card key={emp.id} className={isDark ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'}>
                  {/* Driver Header Row */}
                  <View className="flex-row items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800/40">
                    <View className="flex-row items-center gap-3">
                      <Image source={{ uri: emp.avatar }} className="w-12 h-12 rounded-full" />
                      <View>
                        <Text className={`font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {emp.name}
                        </Text>
                        <View className="flex-row items-center gap-1.5 mt-0.5">
                          <View className={`w-2.5 h-2.5 rounded-full ${emp.status === 'active' ? 'bg-green-500' : 'bg-slate-400'}`} />
                          <Text className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {emp.status === 'active' ? 'En servicio' : 'Desconectado'}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View className="items-end">
                      <View className="flex-row items-center gap-1">
                        <Ionicons name="star" size={14} color="#EAB308" />
                        <Text className="text-amber-500 font-bold text-sm">{emp.rating}</Text>
                      </View>
                      <Text className="text-[10px] text-slate-400 mt-1">{emp.tripsCount} viajes completados</Text>
                    </View>
                  </View>

                  {/* Vehicle Information */}
                  <View className="bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl mb-4 flex-row justify-between items-center">
                    <View>
                      <Text className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Vehículo Utilizado</Text>
                      <Text className={`text-xs font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {emp.vehicle.model}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Placa / Color</Text>
                      <Text className={`text-xs font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {emp.vehicle.plate} ({emp.vehicle.color})
                      </Text>
                    </View>
                  </View>

                  {/* Financial metrics */}
                  <View className="flex-row gap-4 mb-2">
                    <View className="flex-1 bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl">
                      <Text className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Ganancias Conductor</Text>
                      <Text className={`text-sm font-black mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        ${emp.totalEarnings.toFixed(2)}
                      </Text>
                    </View>
                    <View className="flex-1 bg-taxi/10 p-3 rounded-2xl border border-taxi/30">
                      <Text className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Ganancia para Mí (20%)</Text>
                      <Text className="text-sm font-black text-slate-900 dark:text-taxi mt-0.5">
                        ${emp.adminCut.toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  {/* Extra corresponding ideas: Actions */}
                  <View className="flex-row gap-2 mt-4">
                    <Button
                      title="Cambiar Vehículo"
                      variant="secondary"
                      onPress={() => alert(`Reasignar vehículo a ${emp.name}`)}
                      className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"
                      textClassName="text-xs"
                    />
                    <Button
                      title="Ver Detalles"
                      variant="secondary"
                      onPress={() => alert(`Historial completo de ${emp.name}`)}
                      className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800"
                      textClassName="text-xs"
                    />
                  </View>
                </Card>
              ))}
            </View>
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
          onPress={() => setActiveTab('resumen')} 
          className={`items-center flex-1 py-2 px-3 rounded-full flex-row justify-center gap-2 ${
            activeTab === 'resumen' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'resumen' ? 'stats-chart' : 'stats-chart-outline'} 
            size={20} 
            color={activeTab === 'resumen' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'resumen' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Resumen
          </Text>
        </Pressable>

        <Pressable 
          onPress={() => setActiveTab('empleados')} 
          className={`items-center flex-1 py-2 px-3 rounded-full flex-row justify-center gap-2 ${
            activeTab === 'empleados' 
              ? isDark ? 'bg-amber-400/15' : 'bg-amber-500/10' 
              : 'bg-transparent'
          }`}
        >
          <Ionicons 
            name={activeTab === 'empleados' ? 'people' : 'people-outline'} 
            size={20} 
            color={activeTab === 'empleados' ? '#EAB308' : isDark ? '#94A3B8' : '#64748B'} 
          />
          <Text className={`text-xs font-bold ${activeTab === 'empleados' ? 'text-amber-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Empleados
          </Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}
