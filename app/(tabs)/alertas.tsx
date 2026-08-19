import type { LucideIcon } from 'lucide-react-native';
import { AlertTriangle, CheckCircle2, Clock, RefreshCw, Truck } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { NotificationCard } from '@/components/notification-card';
import { FilterChip } from '@/components/ui/filter-chip';
import { notifications } from '@/data/notifications';
import { NotificationType } from '@/types/notification';

const iconMeta: Record<NotificationType, { icon: LucideIcon; color: string; bgClass: string }> = {
  delivered: { icon: CheckCircle2, color: '#219653', bgClass: 'bg-success-light' },
  in_transit: { icon: Truck, color: '#2F80ED', bgClass: 'bg-primary-light' },
  incident: { icon: AlertTriangle, color: '#EF4444', bgClass: 'bg-danger-light' },
  delayed: { icon: Clock, color: '#F2994A', bgClass: 'bg-warning-light' },
  updated: { icon: RefreshCw, color: '#9B51E0', bgClass: 'bg-accent-light' },
};

type FilterKey = 'todas' | 'no_leidas' | 'envios' | 'incidencias';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'todas', label: 'Todas' },
  { key: 'no_leidas', label: 'No leídas' },
  { key: 'envios', label: 'Envíos' },
  { key: 'incidencias', label: 'Incidencias' },
];

const groups = ['Hoy', 'Ayer', 'Anteriores'] as const;

export default function AlertasScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('todas');

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      if (activeFilter === 'no_leidas') return !notification.read;
      if (activeFilter === 'envios') return notification.category === 'envios';
      if (activeFilter === 'incidencias') return notification.category === 'incidencias';
      return true;
    });
  }, [activeFilter]);

  return (
    <View className="flex-1 bg-surface pt-14">
      <View className="flex-row items-center justify-between px-4 pb-2">
        <Text className="text-2xl font-bold text-ink">Notificaciones</Text>
        <Text className="text-sm font-semibold text-primary">Marcar todas como leídas</Text>
      </View>

      <ScrollView contentContainerClassName="gap-5 px-4 pb-8 pt-2">
        <View className="flex-row flex-wrap gap-2">
          {filters.map((filter) => (
            <FilterChip
              key={filter.key}
              label={filter.label}
              active={activeFilter === filter.key}
              onPress={() => setActiveFilter(filter.key)}
            />
          ))}
        </View>

        {groups.map((group) => {
          const groupNotifications = filteredNotifications.filter((notification) => notification.group === group);
          if (groupNotifications.length === 0) return null;
          return (
            <View key={group} className="gap-3">
              <Text className="text-xs font-bold uppercase tracking-wide text-muted">{group}</Text>
              <View className="gap-3">
                {groupNotifications.map((notification) => {
                  const meta = iconMeta[notification.type];
                  return (
                    <NotificationCard
                      key={notification.id}
                      icon={meta.icon}
                      iconColor={meta.color}
                      iconBgClass={meta.bgClass}
                      title={notification.title}
                      message={notification.message}
                      time={notification.time}
                      unread={!notification.read}
                    />
                  );
                })}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
