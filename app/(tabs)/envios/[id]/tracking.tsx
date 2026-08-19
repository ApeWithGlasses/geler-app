import { useLocalSearchParams } from 'expo-router';
import { Calendar, MapPin } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { shipments } from '@/data/shipments';
import { TrackingStep } from '@/types/shipment';

const stepStateMeta: Record<TrackingStep['state'], { dot: string; badgeBg: string; badgeText: string; label: string }> = {
  completed: { dot: 'bg-primary', badgeBg: 'bg-surface', badgeText: 'text-muted', label: 'Completado' },
  current: { dot: 'bg-primary', badgeBg: 'bg-primary-light', badgeText: 'text-primary', label: 'Estado actual' },
  estimated: { dot: 'bg-border', badgeBg: 'bg-surface', badgeText: 'text-subtle', label: 'Estimado' },
};

export default function ShipmentTrackingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const shipment = shipments.find((item) => item.id === id) ?? shipments[0];

  return (
    <View className="flex-1 bg-surface pt-14">
      <ScreenHeader title="Rastreo de envío" />
      <ScrollView contentContainerClassName="gap-4 px-4 pb-8">
        <Card className="gap-2 p-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-lg font-bold text-ink">{shipment.id}</Text>
            <StatusBadge status={shipment.status} />
          </View>
          <View className="flex-row items-center gap-2">
            <MapPin size={16} color="#2F80ED" />
            <Text className="text-sm text-ink">
              {shipment.origin} → {shipment.destination}
            </Text>
          </View>
        </Card>

        <View className="h-40 justify-start overflow-hidden rounded-2xl bg-primary-light p-3">
          <View className="self-start rounded-full bg-white px-3 py-1">
            <Text className="text-xs font-semibold text-primary">GPS Activo</Text>
          </View>
        </View>

        <Card className="gap-4 p-4">
          <Text className="text-xs font-bold uppercase tracking-wide text-muted">Estado de la entrega</Text>
          <View>
            {shipment.trackingSteps.map((step, index) => {
              const meta = stepStateMeta[step.state];
              const isLast = index === shipment.trackingSteps.length - 1;
              return (
                <View key={step.label} className="flex-row gap-3">
                  <View className="items-center">
                    <View className={`h-3 w-3 rounded-full ${meta.dot}`} />
                    {!isLast && <View className="w-px flex-1 bg-border" />}
                  </View>
                  <View className={`flex-1 flex-row items-start justify-between ${isLast ? '' : 'pb-4'}`}>
                    <View className="gap-1">
                      <Text
                        className={`text-sm font-semibold ${step.state === 'current' ? 'text-primary' : 'text-ink'}`}>
                        {step.label}
                      </Text>
                      <Text className="text-xs text-subtle">
                        {step.date} · {step.time}
                      </Text>
                    </View>
                    <View className={`rounded-full px-2 py-1 ${meta.badgeBg}`}>
                      <Text className={`text-xs font-semibold ${meta.badgeText}`}>{meta.label}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </Card>

        <Card className="flex-row items-center gap-3 bg-primary-light p-4">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
            <Calendar size={18} color="#2F80ED" />
          </View>
          <View>
            <Text className="text-sm text-muted">Entrega estimada</Text>
            <Text className="text-base font-bold text-primary">{shipment.estimatedDelivery}</Text>
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}
