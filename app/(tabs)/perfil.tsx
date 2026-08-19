import { Bell, ChevronRight, CircleHelp, LogOut, User } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Card } from '@/components/ui/card';
import { currentUser } from '@/data/user';

const menuItems = [
  { icon: User, label: 'Mi cuenta' },
  { icon: Bell, label: 'Preferencias de notificaciones' },
  { icon: CircleHelp, label: 'Ayuda y soporte' },
];

export default function PerfilScreen() {
  return (
    <ScrollView className="flex-1 bg-surface" contentContainerClassName="gap-6 px-4 pb-8 pt-14">
      <Text className="text-2xl font-bold text-ink">Perfil</Text>

      <Card className="items-center gap-3 p-6">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-primary-light">
          <Text className="text-2xl font-bold text-primary">{currentUser.initials}</Text>
        </View>
        <View className="items-center gap-1">
          <Text className="text-lg font-bold text-ink">{currentUser.fullName}</Text>
          <Text className="text-sm text-muted">{currentUser.email}</Text>
        </View>
      </Card>

      <Card>
        {menuItems.map((item, index) => (
          <Pressable
            key={item.label}
            className={`flex-row items-center gap-3 p-4 active:opacity-70 ${
              index !== menuItems.length - 1 ? 'border-b border-border' : ''
            }`}>
            <item.icon size={18} color="#6B7280" />
            <Text className="flex-1 text-sm font-medium text-ink">{item.label}</Text>
            <ChevronRight size={18} color="#9CA3AF" />
          </Pressable>
        ))}
      </Card>

      <Pressable className="flex-row items-center justify-center gap-2 rounded-xl border border-danger-light bg-danger-light p-4 active:opacity-80">
        <LogOut size={18} color="#EF4444" />
        <Text className="text-sm font-semibold text-danger">Cerrar sesión</Text>
      </Pressable>
    </ScrollView>
  );
}
