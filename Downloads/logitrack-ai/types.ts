export enum ShipmentStatus {
  PLANNED = 'Planned',
  IN_TRANSIT = 'In Transit',
  CUSTOMS = 'Customs',
  ARRIVED = 'Arrived'
}

export interface Shipment {
  id: string;
  name: string; // Product Name
  eta: string; // Estimated Time of Arrival or Arrival Date
  quantity: number;
  netWeight: number;
  grossWeight: number;
  currentLocation: string; // e.g., XinJiang - 100 Km
  containerNumber?: string;
  freightCost?: number; // Cost for transport
  pricePerKg?: number; // Cost of goods
  status: ShipmentStatus;
  lastUpdated: string;
}

export interface ShipmentFormData {
  name: string;
  eta: string;
  quantity: number;
  netWeight: number;
  grossWeight: number;
  currentLocation: string;
  containerNumber: string;
  status: ShipmentStatus;
}
