import { useUser } from '@clerk/expo';
import { router } from 'expo-router';
import { Bell, CheckCircle2, Clock, Package, Truck, User as UserIcon } from 'lucide-react-native';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';

import { MetricCard } from '@/components/metric-card';
import { ShipmentCard } from '@/components/shipment-card';
import { shipments } from '@/data/shipments';
import { getFirstName } from '@/lib/clerk-user';

const metrics = [
  { icon: Package, value: 12, label: 'Envíos activos', iconColor: '#2F80ED', iconBgClass: 'bg-primary-light' },
  { icon: Truck, value: 8, label: 'En tránsito', iconColor: '#2F80ED', iconBgClass: 'bg-primary-light' },
  { icon: CheckCircle2, value: 3, label: 'Entregados', iconColor: '#219653', iconBgClass: 'bg-success-light' },
  { icon: Clock, value: 1, label: 'Pendientes', iconColor: '#F2994A', iconBgClass: 'bg-warning-light' },
];

export default function DashboardScreen() {
  const { user } = useUser();
  const recentShipments = shipments.slice(0, 3);

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerClassName="gap-6 px-4 pb-8 pt-14">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white">
            <Image source={require('@/assets/images/icon.png')} className="h-full w-full" resizeMode="cover" />
          </View>
          <View>
            <Text className="text-base font-extrabold text-ink">GELER</Text>
            <Text className="text-sm text-muted">Buenos días, {getFirstName(user)}</Text>
          </View>
        </View>
        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={() => router.navigate('/alertas')}
            className="relative h-10 w-10 items-center justify-center rounded-full bg-white">
            <Bell size={18} color="#111827" />
            <View className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
          </Pressable>
          <Pressable
            onPress={() => router.navigate('/perfil')}
            className="h-10 w-10 items-center justify-center rounded-full bg-white">
            <UserIcon size={18} color="#2F80ED" />
          </Pressable>
        </View>
      </View>

      <View className="gap-3">
        <Text className="text-xs font-bold uppercase tracking-wide text-muted">Resumen de actividad</Text>
        <View className="flex-row flex-wrap justify-between gap-y-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </View>
      </View>

      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold uppercase tracking-wide text-muted">Envíos recientes</Text>
          <Text className="text-sm font-semibold text-primary" onPress={() => router.navigate('/envios')}>
            Ver todos
          </Text>
        </View>
        <View className="gap-3">
          {recentShipments.map((shipment) => (
            <ShipmentCard key={shipment.id} shipment={shipment} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
