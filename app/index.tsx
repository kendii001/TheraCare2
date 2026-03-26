// app/index.tsx — entry point, redirects to auth or main tabs
import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function Index() {
  const { user } = useAuth();
  if (!user) return <Redirect href="/register" />;
  return <Redirect href={user.role === 'therapist' ? '/(tabs)/dashboard' : '/(tabs)/home'} />;
}
