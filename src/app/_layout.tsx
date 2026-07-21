import { Stack } from 'expo-router';
import { ThemeProvider } from 'expo-router/react-navigation';
import { LogBox } from 'react-native';
import { AppProvider, useApp } from '../context/AppContext';
import '../global.css';

LogBox.ignoreLogs(['[Reanimated] Reading from `value` during component render']);

function NavigationWrapper() {
  const { theme } = useApp();

  const CustomDarkTheme = {
    dark: true,
    colors: {
      primary: '#F5C000',
      background: '#09090B', // Pitch black as requested (Image reference style)
      card: '#18181B', // Dark charcoal zinc-900 card
      text: '#F8FAFC',
      border: 'rgba(255,255,255,0.06)',
      notification: '#F5C000',
    },
    fonts: {
      regular: { fontFamily: 'System', fontWeight: 'normal' as const },
      medium: { fontFamily: 'System', fontWeight: '500' as const },
      bold: { fontFamily: 'System', fontWeight: 'bold' as const },
      heavy: { fontFamily: 'System', fontWeight: '900' as const },
    }
  };

  const CustomLightTheme = {
    dark: false,
    colors: {
      primary: '#F5C000',
      background: '#F8FAFC',
      card: '#FFFFFF',
      text: '#0F172A',
      border: 'rgba(0,0,0,0.08)',
      notification: '#F5C000',
    },
    fonts: {
      regular: { fontFamily: 'System', fontWeight: 'normal' as const },
      medium: { fontFamily: 'System', fontWeight: '500' as const },
      bold: { fontFamily: 'System', fontWeight: 'bold' as const },
      heavy: { fontFamily: 'System', fontWeight: '900' as const },
    }
  };

  return (
    <ThemeProvider value={theme === 'dark' ? CustomDarkTheme : CustomLightTheme}>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <NavigationWrapper />
    </AppProvider>
  );
}
