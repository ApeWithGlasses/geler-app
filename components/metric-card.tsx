import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

interface MetricCardProps {
  icon: LucideIcon;
  value: number;
  label: string;
  iconColor: string;
  iconBgClass: string;
}

export function MetricCard({ icon: Icon, value, label, iconColor, iconBgClass }: MetricCardProps) {
  return (
    <View className="w-[48%] gap-3 rounded-2xl border border-border bg-white p-4">
      <View className="flex-row items-center justify-between">
        <View className={`h-8 w-8 items-center justify-center rounded-lg ${iconBgClass}`}>
          <Icon size={18} color={iconColor} />
        </View>
        <Text className="text-2xl font-bold text-ink">{value}</Text>
      </View>
      <Text className="text-sm text-muted">{label}</Text>
    </View>
  );
}
