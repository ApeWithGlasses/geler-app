import { Text, View } from 'react-native';

import { shipmentStatusMeta } from '@/constants/status';
import { ShipmentStatus } from '@/types/shipment';

export function StatusBadge({ status }: { status: ShipmentStatus }) {
  const meta = shipmentStatusMeta[status];

  return (
    <View className={`rounded-full px-3 py-1 ${meta.bgClass}`}>
      <Text className={`text-xs font-semibold ${meta.textClass}`}>{meta.label}</Text>
    </View>
  );
}
