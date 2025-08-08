import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '../contexts/authContext';
import DebugRedirect from './debug-redirect';
import LoadingScreen from './loading';

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}

function RootLayoutNav() {
  const { user, initialized } = useAuth();
  
  if (!initialized) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        {user ? <Stack.Screen name="(tabs)" /> : <Stack.Screen name="(auth)" />}
      </Stack>
      <DebugRedirect />
    </>
  );
}