import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

interface ScreenHeaderProps {
  title: string;
  rightSlot?: ReactNode;
  onBack?: () => void;
}

export function ScreenHeader({ title, rightSlot, onBack }: ScreenHeaderProps) {
  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) router.back();
  };

  return (
    <View className="flex-row items-center justify-between px-4 pb-4">
      <Pressable
        onPress={handleBack}
        hitSlop={8}
        className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-80">
        <ArrowLeft size={20} color="#111827" />
      </Pressable>
      <Text className="text-xl font-bold text-ink">{title}</Text>
      <View className="h-10 w-10 items-center justify-center">{rightSlot}</View>
    </View>
  );
}
