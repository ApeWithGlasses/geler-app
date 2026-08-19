import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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
              <Text className="text-2xl font-bold text-ink">Registrarse</Text>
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
              <TextField
                label="Repita su contraseña"
                placeholder="••••••••••"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            <View className="gap-4">
              <Button label="Registrarse" onPress={() => router.replace('/login')} />
              <Text className="text-center text-sm font-medium text-primary">¿Necesita ayuda para registrarse?</Text>
            </View>

            <Text className="text-center text-sm text-muted">
              ¿Ya tienes cuenta?{' '}
              <Text className="font-semibold text-primary" onPress={() => router.back()}>
                Inicia sesión
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
