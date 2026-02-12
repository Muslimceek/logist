import { Shipment, ShipmentStatus } from './types';

export const INITIAL_SHIPMENTS: Shipment[] = [
  // Stock (Uluchat Astatka)
  {
    id: '1',
    name: 'Karani akumlyatori',
    eta: '2025-06-30',
    quantity: 1,
    netWeight: 210,
    grossWeight: 198,
    currentLocation: 'Uluchat Warehouse',
    status: ShipmentStatus.ARRIVED,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Nano Calcium Carbonate SF',
    eta: '2025-12-28',
    quantity: 12,
    netWeight: 15000,
    grossWeight: 15420,
    currentLocation: 'Uluchat Warehouse',
    status: ShipmentStatus.ARRIVED,
    lastUpdated: new Date().toISOString(),
  },
  // Transit (Xitoy-Uluchat)
  {
    id: '3',
    name: 'N-BUTYL ACETATE',
    eta: '2026-02-12',
    quantity: 88,
    netWeight: 15840,
    grossWeight: 18500,
    currentLocation: 'XinJiang - 100 Km',
    status: ShipmentStatus.IN_TRANSIT,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Mix Xylene',
    eta: '2026-02-12',
    quantity: 128,
    netWeight: 23040,
    grossWeight: 26112,
    currentLocation: 'XinJiang - 100 Km',
    status: ShipmentStatus.IN_TRANSIT,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'PPG DG',
    eta: '2026-02-15',
    quantity: 1,
    netWeight: 20160,
    grossWeight: 23162,
    currentLocation: 'Qingdao Port',
    status: ShipmentStatus.PLANNED,
    lastUpdated: new Date().toISOString(),
  }
];
