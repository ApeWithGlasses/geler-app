import { router, useLocalSearchParams } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import { Calendar, MapPin, User } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { shipments } from '@/data/shipments';

function DetailRow({
  icon: Icon,
  label,
  value,
  valueClassName,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <View className="flex-row items-center gap-2">
      <Icon size={16} color="#6B7280" />
      <Text className="flex-1 text-sm text-muted">{label}</Text>
      <Text className={`text-sm font-semibold text-ink ${valueClassName ?? ''}`}>{value}</Text>
    </View>
  );
}

export default function ShipmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const shipment = shipments.find((item) => item.id === id) ?? shipments[0];

  const specs: [string, string][] = [
    ['Tipo de paquete:', shipment.packageType],
    ['Número de paquetes:', String(shipment.packageCount)],
    ['Peso total:', shipment.totalWeight],
    ['Vehículo:', shipment.vehicle],
    ['Conductor asignado:', shipment.driver],
  ];

  return (
    <View className="flex-1 bg-surface pt-14">
      <ScreenHeader title="Detalle de envío" />
      <ScrollView contentContainerClassName="gap-4 px-4 pb-8">
        <Card>
          <View className="flex-row items-center justify-between p-4 pb-3">
            <Text className="text-lg font-bold text-ink">{shipment.id}</Text>
            <StatusBadge status={shipment.status} />
          </View>
          <View className="h-px bg-border" />
          <View className="gap-3 p-4">
            <DetailRow icon={User} label="Cliente:" value={shipment.customer} />
            <View className="flex-row items-start gap-2">
              <View className="mt-0.5">
                <MapPin size={16} color="#6B7280" />
              </View>
              <View className="flex-1 gap-2">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Origen:</Text>
                  <Text className="text-sm font-semibold text-ink">{shipment.origin}</Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Destino:</Text>
                  <Text className="text-sm font-semibold text-ink">{shipment.destination}</Text>
                </View>
              </View>
            </View>
            <DetailRow icon={Calendar} label="Fecha de envío:" value={shipment.shippedDate} />
            <DetailRow
              icon={Calendar}
              label="Entrega estimada:"
              value={shipment.estimatedDelivery}
              valueClassName="text-primary"
            />
          </View>
        </Card>

        <Card>
          <Text className="p-4 pb-3 text-base font-bold text-ink">Información del envío</Text>
          <View className="h-px bg-border" />
          <View className="gap-3 p-4">
            {specs.map(([label, value]) => (
              <View key={label} className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{label}</Text>
                <Text className="text-sm font-semibold text-ink">{value}</Text>
              </View>
            ))}
          </View>
        </Card>

        <View className="gap-3">
          <Button label="Rastrear envío" onPress={() => router.push(`/envios/${shipment.id}/tracking`)} />
          <Button label="Actualizar estado" variant="secondary" onPress={() => {}} />
        </View>
      </ScrollView>
    </View>
  );
}
