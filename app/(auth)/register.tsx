import { useSignUp } from '@clerk/expo/legacy';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { getClerkErrorMessage } from '@/lib/clerk-user';

export default function RegisterScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [code, setCode] = useState('');
  const [pendingVerification, setPendingVerification] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onCreateAccount = async () => {
    if (!isLoaded || submitting) return;
    setError('');
    if (!firstName.trim() || !lastName.trim()) {
      setError('Ingresa tu nombre y apellido.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setSubmitting(true);
    try {
      await signUp.create({ firstName, lastName, emailAddress: email, password });
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setPendingVerification(true);
    } catch (err) {
      setError(getClerkErrorMessage(err, 'No se pudo crear la cuenta.'));
    } finally {
      setSubmitting(false);
    }
  };

  const onVerify = async () => {
    if (!isLoaded || submitting) return;
    setError('');
    setSubmitting(true);
    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        router.replace('/(tabs)');
      } else {
        setError('No se pudo verificar el código.');
      }
    } catch (err) {
      setError(getClerkErrorMessage(err, 'Código de verificación inválido.'));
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
              <Text className="text-2xl font-bold text-ink">
                {pendingVerification ? 'Verifica tu correo' : 'Registrarse'}
              </Text>
            </View>

            {pendingVerification ? (
              <>
                <Text className="text-center text-sm text-muted">
                  Enviamos un código de verificación a {email}
                </Text>
                <View className="gap-4">
                  <TextField
                    label="Código de verificación"
                    placeholder="123456"
                    keyboardType="number-pad"
                    value={code}
                    onChangeText={setCode}
                  />
                  {error ? <Text className="text-sm text-danger">{error}</Text> : null}
                </View>
                <View className="gap-4">
                  <Button
                    label={submitting ? 'Verificando...' : 'Verificar'}
                    onPress={onVerify}
                    disabled={submitting}
                  />
                  <Text
                    className="text-center text-sm font-medium text-primary"
                    onPress={() => {
                      setPendingVerification(false);
                      setCode('');
                      setError('');
                    }}>
                    ¿Correo incorrecto? Volver
                  </Text>
                </View>
              </>
            ) : (
              <>
                <View className="gap-4">
                  <View className="flex-row gap-3">
                    <View className="flex-1">
                      <TextField
                        label="Nombre"
                        placeholder="Carlos"
                        autoCapitalize="words"
                        value={firstName}
                        onChangeText={setFirstName}
                      />
                    </View>
                    <View className="flex-1">
                      <TextField
                        label="Apellido"
                        placeholder="Ramírez"
                        autoCapitalize="words"
                        value={lastName}
                        onChangeText={setLastName}
                      />
                    </View>
                  </View>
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
                  {error ? <Text className="text-sm text-danger">{error}</Text> : null}
                </View>

                <View className="gap-4">
                  <Button
                    label={submitting ? 'Creando cuenta...' : 'Registrarse'}
                    onPress={onCreateAccount}
                    disabled={submitting}
                  />
                  <Text className="text-center text-sm font-medium text-primary">¿Necesita ayuda para registrarse?</Text>
                </View>

                <Text className="text-center text-sm text-muted">
                  ¿Ya tienes cuenta?{' '}
                  <Text className="font-semibold text-primary" onPress={() => router.back()}>
                    Inicia sesión
                  </Text>
                </Text>
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
