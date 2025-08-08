import { router } from 'expo-router';
import { useEffect } from 'react';
import { useAuth } from '../contexts/authContext';

export default function DebugRedirect() {
  const { user } = useAuth();

  useEffect(() => {
    console.log('DebugRedirect - User:', user ? user.email : 'No user');
    if (user) {
      router.replace('/(tabs)');
    } else {
      router.replace('/(auth)/login');
    }
  }, [user]);

  return null;
}