import { ShipmentStatus } from '@/types/shipment';

interface StatusMeta {
  label: string;
  textClass: string;
  bgClass: string;
}

export const shipmentStatusMeta: Record<ShipmentStatus, StatusMeta> = {
  pendiente: { label: 'Pendiente', textClass: 'text-warning', bgClass: 'bg-warning-light' },
  en_transito: { label: 'En tránsito', textClass: 'text-primary', bgClass: 'bg-primary-light' },
  entregado: { label: 'Entregado', textClass: 'text-success', bgClass: 'bg-success-light' },
};
