import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

interface NotificationCardProps {
  icon: LucideIcon;
  iconColor: string;
  iconBgClass: string;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
}

export function NotificationCard({
  icon: Icon,
  iconColor,
  iconBgClass,
  title,
  message,
  time,
  unread,
}: NotificationCardProps) {
  return (
    <View className={`flex-row gap-3 rounded-2xl border bg-white p-4 ${unread ? 'border-primary' : 'border-border'}`}>
      <View className={`h-9 w-9 items-center justify-center rounded-full ${iconBgClass}`}>
        <Icon size={18} color={iconColor} />
      </View>
      <View className="flex-1 gap-1">
        <View className="flex-row items-start justify-between gap-2">
          <Text className="flex-1 text-base font-semibold text-ink">{title}</Text>
          <Text className="text-xs text-subtle">{time}</Text>
        </View>
        <Text className="text-sm text-muted">{message}</Text>
      </View>
    </View>
  );
}
