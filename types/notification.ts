export type NotificationType = 'delivered' | 'in_transit' | 'incident' | 'delayed' | 'updated';

export type NotificationGroup = 'Hoy' | 'Ayer' | 'Anteriores';

export type NotificationCategory = 'envios' | 'incidencias';

export interface AppNotification {
  id: string;
  type: NotificationType;
  category: NotificationCategory;
  title: string;
  message: string;
  time: string;
  read: boolean;
  group: NotificationGroup;
}
