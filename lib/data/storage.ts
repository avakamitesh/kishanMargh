export type StorageFacility = {
  id: string;
  name: string;
  location: string;
  capacity: string;
  available: string;
  pricing: string;
  contact: string;
};

export const storageFacilities: StorageFacility[] = [
  {
    id: 'CS1',
    name: 'Himalaya Cold Storage',
    location: 'MIDC, Satara',
    capacity: '5000 MT',
    available: '1200 MT',
    pricing: '₹150/MT per month',
    contact: '9123456780',
  },
  {
    id: 'CS2',
    name: 'AgriFresh Cold Chain',
    location: 'Chakan, Pune',
    capacity: '10000 MT',
    available: '3000 MT',
    pricing: '₹180/MT per month',
    contact: '9123456781',
  },
  {
    id: 'CS3',
    name: 'Kisan Cold Storage',
    location: 'Vashi, Navi Mumbai',
    capacity: '7500 MT',
    available: '500 MT',
    pricing: '₹200/MT per month',
    contact: '9123456782',
  },
  {
    id: 'CS4',
    name: 'Fresh Fruits Co-operative',
    location: 'Pimpalgaon, Nashik',
    capacity: '12000 MT',
    available: '4500 MT',
    pricing: '₹140/MT per month',
    contact: '9123456783',
  },
  {
    id: 'CS5',
    name: 'Shetkari Cold Services',
    location: 'Baramati, Pune',
    capacity: '3000 MT',
    available: 'Full',
    pricing: '₹160/MT per month',
    contact: '9123456784',
  },
];
