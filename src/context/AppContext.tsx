import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

export type Role = 'admin' | 'conductor' | 'cliente';
export type ThemeMode = 'light' | 'dark';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  preferredPayment: 'visa' | 'efectivo';
}

export interface Trip {
  pickup: string;
  destination: string;
  status: 'idle' | 'searching' | 'driver_assigned' | 'in_transit' | 'completed' | 'canceled';
  driverName?: string;
  vehiclePlate?: string;
  price: string;
  eta: string;
}

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  activeTrip: Trip | null;
  startTripSimulation: (pickup: string, destination: string, price: string) => void;
  cancelTrip: () => void;
  updateTripStatus: (status: Trip['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [role, setRoleState] = useState<Role>('cliente');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Carlos Mendoza',
    email: 'carlos@taxifleet.com',
    phone: '+502 5555 1234',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    emergencyContactName: 'María Mendoza (Esposa)',
    emergencyContactPhone: '+502 5555 9876',
    preferredPayment: 'visa',
  });

  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    setActiveTrip(null);
  };

  const updateProfile = (updatedFields: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updatedFields }));
  };

  const startTripSimulation = (pickup: string, destination: string, price: string) => {
    setActiveTrip({
      pickup,
      destination,
      status: 'searching',
      price,
      eta: '3 min',
    });

    // Simulate flow: Searching -> Driver Assigned -> In Transit -> Completed
    setTimeout(() => {
      setActiveTrip((prev) =>
        prev && prev.status === 'searching'
          ? {
              ...prev,
              status: 'driver_assigned',
              driverName: 'Juan Gómez',
              vehiclePlate: 'P-821DKS (Toyota Prius)',
            }
          : prev
      );
    }, 3000);

    setTimeout(() => {
      setActiveTrip((prev) =>
        prev && prev.status === 'driver_assigned'
          ? {
              ...prev,
              status: 'in_transit',
            }
          : prev
      );
    }, 8000);

    setTimeout(() => {
      setActiveTrip((prev) =>
        prev && prev.status === 'in_transit'
          ? {
              ...prev,
              status: 'completed',
            }
          : prev
      );
    }, 13000);
  };

  const cancelTrip = () => {
    setActiveTrip((prev) => (prev ? { ...prev, status: 'canceled' } : null));
    // Completely clear after 1.5 seconds so it registers in finished history
    setTimeout(() => {
      setActiveTrip(null);
    }, 1500);
  };

  const updateTripStatus = (status: Trip['status']) => {
    setActiveTrip((prev) => (prev ? { ...prev, status } : null));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        theme,
        setTheme,
        profile,
        updateProfile,
        activeTrip,
        startTripSimulation,
        cancelTrip,
        updateTripStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
