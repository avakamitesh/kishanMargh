export type TransportOption = {
  id: string;
  type: 'Truck' | 'Train' | 'Tractor';
  name: string;
  capacity: string;
  availability: 'Available' | 'On Trip' | 'Maintenance';
  contact: string;
  location: string;
};

export const transportOptions: TransportOption[] = [
  {
    id: 'T1',
    type: 'Truck',
    name: 'Bharat Logistics',
    capacity: '10 Tons',
    availability: 'Available',
    contact: '9876543210',
    location: 'Nashik, Maharashtra',
  },
  {
    id: 'T2',
    type: 'Truck',
    name: 'Kisan Transports',
    capacity: '15 Tons',
    availability: 'On Trip',
    contact: '9876543211',
    location: 'Pune, Maharashtra',
  },
  {
    id: 'T3',
    type: 'Tractor',
    name: 'Ram\'s Tractor Service',
    capacity: '5 Tons',
    availability: 'Available',
    contact: '9876543212',
    location: 'Baramati, Maharashtra',
  },
  {
    id: 'R1',
    type: 'Train',
    name: 'Indian Railways Cargo',
    capacity: '500 Tons (per wagon)',
    availability: 'Available',
    contact: '139',
    location: 'Manmad Junction',
  },
  {
    id: 'T4',
    type: 'Truck',
    name: 'GreenField Movers',
    capacity: '12 Tons',
    availability: 'Available',
    contact: '9876543213',
    location: 'Nagpur, Maharashtra',
  },
  {
    id: 'T5',
    type: 'Tractor',
    name: 'Local Goods Carrier',
    capacity: '3 Tons',
    availability: 'Maintenance',
    contact: '9876543214',
    location: 'Satara, Maharashtra',
  },
];
