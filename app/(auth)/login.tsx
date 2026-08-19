import { useSignIn } from '@clerk/expo/legacy';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { getClerkErrorMessage } from '@/lib/clerk-user';

export default function LoginScreen() {
  const { isLoaded, signIn, setActive } = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSignIn = async () => {
    if (!isLoaded || submitting) return;
    setError('');
    setSubmitting(true);
    try {
      const result = await signIn.create({ identifier: email, password });
      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        router.replace('/(tabs)');
      } else {
        setError('No se pudo completar el inicio de sesión.');
      }
    } catch (err) {
      setError(getClerkErrorMessage(err, 'Correo o contraseña incorrectos.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View className="flex-1 bg-surface">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-6 py-10"
          keyboardShouldPersistTaps="handled">
          <View className="gap-6 rounded-3xl bg-white p-6">
            <View className="items-center gap-3">
              <View className="h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image source={require('@/assets/images/icon.png')} className="h-full w-full" resizeMode="cover" />
              </View>
              <Text className="text-2xl font-bold text-ink">Iniciar sesión</Text>
            </View>

            <View className="gap-4">
              <TextField
                label="Ingrese su correo electrónico"
                placeholder="correo@ejemplo.com"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
              <TextField
                label="Ingrese su contraseña"
                placeholder="••••••••••"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
              {error ? <Text className="text-sm text-danger">{error}</Text> : null}
            </View>

            <View className="gap-4">
              <Button
                label={submitting ? 'Ingresando...' : 'Iniciar sesión'}
                onPress={onSignIn}
                disabled={submitting}
              />
              <Text className="text-center text-sm font-medium text-primary">¿Olvidó su contraseña?</Text>
            </View>

            <Text className="text-center text-sm text-muted">
              ¿No tienes cuenta?{' '}
              <Text className="font-semibold text-primary" onPress={() => router.push('/register')}>
                Regístrate
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
