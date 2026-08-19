import { router } from 'expo-router';
import { Calendar, MapPin, User } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { StatusBadge } from '@/components/ui/status-badge';
import { Shipment } from '@/types/shipment';

interface ShipmentCardProps {
  shipment: Shipment;
  variant?: 'compact' | 'full';
}

export function ShipmentCard({ shipment, variant = 'compact' }: ShipmentCardProps) {
  return (
    <Pressable
      onPress={() => router.push(`/envios/${shipment.id}`)}
      className="rounded-2xl border border-border bg-white active:opacity-80">
      <View className="flex-row items-center justify-between p-4 pb-3">
        <Text className="text-base font-bold text-ink">{shipment.id}</Text>
        <StatusBadge status={shipment.status} />
      </View>
      <View className="h-px bg-border" />
      <View className="gap-2 p-4">
        <View className="flex-row items-center gap-2">
          <User size={16} color="#6B7280" />
          <Text className="flex-1 text-sm text-ink">{shipment.customer}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <MapPin size={16} color="#6B7280" />
          <Text className="flex-1 text-sm text-ink">
            {variant === 'full' ? `${shipment.origin} → ${shipment.destination}` : shipment.destination}
          </Text>
        </View>
        {variant === 'full' && (
          <View className="flex-row items-center gap-2">
            <Calendar size={16} color="#6B7280" />
            <Text className="flex-1 text-sm text-muted">Enviado: {shipment.shippedDate}</Text>
          </View>
        )}
      </View>
      <View className="h-px bg-border" />
      <View className="flex-row items-center justify-between p-4 pt-3">
        {variant === 'compact' ? (
          <View className="flex-row items-center gap-2">
            <Calendar size={16} color="#9CA3AF" />
            <Text className="text-sm text-muted">Est. entrega:</Text>
          </View>
        ) : (
          <Text className="text-sm text-muted">Est. entrega:</Text>
        )}
        <Text className="text-sm font-semibold text-primary">{shipment.estimatedDelivery}</Text>
      </View>
    </Pressable>
  );
}
