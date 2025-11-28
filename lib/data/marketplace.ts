export type Produce = {
    id: string;
    farmerName: string;
    farmerLocation: string;
    name: string;
    price: string;
    quantity: string;
    imageUrl: string;
    imageHint: string;
};
  
export const produceList: Produce[] = [
    {
      id: 'PROD1',
      farmerName: 'Ramesh Kumar',
      farmerLocation: 'Nashik, Maharashtra',
      name: 'Fresh Tomatoes',
      price: '₹25/kg',
      quantity: '500 kg available',
      imageUrl: 'https://images.unsplash.com/photo-1561155749-d85678487349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx0b21hdG9lc3xlbnwwfHx8fDE3NjM4NDU0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      imageHint: 'fresh tomatoes',
    },
    {
        id: 'PROD2',
        farmerName: 'Sita Devi',
        farmerLocation: 'Baramati, Maharashtra',
        name: 'Organic Onions',
        price: '₹30/kg',
        quantity: '1000 kg available',
        imageUrl: 'https://images.unsplash.com/photo-1587049352851-d8a894a8a2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxvcmdhbmljJTIwb25pb25zfGVufDB8fHx8MTc2Mzg0NTUwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'organic onions',
    },
    {
        id: 'PROD3',
        farmerName: 'Vijay Singh',
        farmerLocation: 'Satara, Maharashtra',
        name: 'Sweet Grapes',
        price: '₹60/kg',
        quantity: '200 kg available',
        imageUrl: 'https://images.unsplash.com/photo-1596395328902-34ff4493b169?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxncmFwZXN8ZW58MHx8fHwxNzYzODQ1NTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'sweet grapes',
    }
];

export const myProduceList: Produce[] = [
    {
        id: 'MYPROD1',
        farmerName: 'My Farm',
        farmerLocation: 'Pune, Maharashtra',
        name: 'Crisp Potatoes',
        price: '₹20/kg',
        quantity: '800 kg available',
        imageUrl: 'https://images.unsplash.com/photo-1590165482298-a0a3b83c82b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwb3RhdG9lc3xlbnwwfHx8fDE3NjM4NDU2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'fresh potatoes',
    }
]

