import { useAuth } from '@clerk/expo';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, Text, View } from 'react-native';

export default function SplashScreen() {
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;
    const timeout = setTimeout(() => {
      router.replace(isSignedIn ? '/(tabs)' : '/login');
    }, 1500);
    return () => clearTimeout(timeout);
  }, [isLoaded, isSignedIn]);

  return (
    <View className="flex-1 items-center justify-between bg-primary px-8 py-24">
      <View />
      <View className="items-center gap-4">
        <View className="h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white">
          <Image source={require('@/assets/images/icon.png')} className="h-full w-full" resizeMode="cover" />
        </View>
        <Text className="text-3xl font-extrabold tracking-wide text-white">GELER</Text>
      </View>
      <View className="items-center gap-2">
        <Text className="text-sm font-bold tracking-wide text-white">PLATAFORMA LOGÍSTICA INTELIGENTE</Text>
        <Text className="text-sm text-white/80">Rutas inteligentes y coordinación en tiempo real</Text>
      </View>
    </View>
  );
}
