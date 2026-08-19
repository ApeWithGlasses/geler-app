export type ShipmentStatus = 'pendiente' | 'en_transito' | 'entregado';

export type TrackingStepState = 'completed' | 'current' | 'estimated';

export interface TrackingStep {
  label: string;
  date: string;
  time: string;
  state: TrackingStepState;
}

export interface Shipment {
  id: string;
  status: ShipmentStatus;
  customer: string;
  origin: string;
  destination: string;
  shippedDate: string;
  estimatedDelivery: string;
  packageType: string;
  packageCount: number;
  totalWeight: string;
  vehicle: string;
  driver: string;
  trackingSteps: TrackingStep[];
}
