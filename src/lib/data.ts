import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: 'Beverages' | 'Pastries' | 'Sandwiches' | 'Salads' | 'Main Courses';
  description: string;
  image: ImagePlaceholder;
};

export const menuItems: MenuItem[] = [
  {
    id: 'bev1',
    name: 'Espresso',
    price: 3.00,
    category: 'Beverages',
    description: 'A strong shot of coffee.',
    image: PlaceHolderImages.find(p => p.id === 'coffee-cup')!,
  },
  {
    id: 'bev2',
    name: 'Latte',
    price: 4.50,
    category: 'Beverages',
    description: 'Espresso with steamed milk.',
    image: PlaceHolderImages.find(p => p.id === 'coffee-cup')!,
  },
  {
    id: 'pas1',
    name: 'Croissant',
    price: 2.50,
    category: 'Pastries',
    description: 'Buttery and flaky.',
    image: PlaceHolderImages.find(p => p.id === 'croissant')!,
  },
  {
    id: 'pas2',
    name: 'Chocolate Cake',
    price: 5.50,
    category: 'Pastries',
    description: 'Rich and decadent slice of cake.',
    image: PlaceHolderImages.find(p => p.id === 'cake')!,
  },
  {
    id: 'san1',
    name: 'Club Sandwich',
    price: 8.50,
    category: 'Sandwiches',
    description: 'Classic triple-decker sandwich.',
    image: PlaceHolderImages.find(p => p.id === 'sandwich')!,
  },
  {
    id: 'sal1',
    name: 'Caesar Salad',
    price: 7.00,
    category: 'Salads',
    description: 'Fresh romaine with Caesar dressing.',
    image: PlaceHolderImages.find(p => p.id === 'salad')!,
  },
  {
    id: 'main1',
    name: 'Margherita Pizza',
    price: 12.00,
    category: 'Main Courses',
    description: 'Classic pizza with tomatoes and mozzarella.',
    image: PlaceHolderImages.find(p => p.id === 'pizza')!,
  },
];

export type TableStatus = 'Available' | 'Occupied' | 'Needs Service';
export type Table = {
  id: string;
  code: string;
  status: TableStatus;
};

export const tables: Table[] = Array.from({ length: 10 }, (_, i) => ({
  id: `t${i + 1}`,
  code: `T${i + 1}`,
  status: 'Available',
}));

export const kpiData = {
  totalRevenue: 1250.75,
  totalOrders: 152,
  averageOrderValue: 8.23,
  peakHours: '12 PM - 2 PM',
};

export const revenueData = [
  { day: 'Mon', revenue: 800 },
  { day: 'Tue', revenue: 950 },
  { day: 'Wed', revenue: 1100 },
  { day: 'Thu', revenue: 980 },
  { day: 'Fri', revenue: 1400 },
  { day: 'Sat', revenue: 1600 },
  { day: 'Sun', revenue: 1500 },
];

export type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  price: number;
};

export type OrderStatus = 'New' | 'Preparing' | 'Ready' | 'Paid';

export type Order = {
  id: string;
  timestamp: Date;
  tableCode: string;
  totalAmount: number;
  items: OrderItem[];
  status: OrderStatus;
};

export const initialOrders: Order[] = [
  {
    id: 'ord1',
    timestamp: new Date(new Date().getTime() - 10 * 60000),
    tableCode: 'T3',
    totalAmount: 7.50,
    items: [
      { id: 'bev2', name: 'Latte', quantity: 1, price: 4.50 },
      { id: 'pas1', name: 'Croissant', quantity: 1, price: 2.50 },
    ],
    status: 'Ready',
  },
  {
    id: 'ord2',
    timestamp: new Date(new Date().getTime() - 5 * 60000),
    tableCode: 'T7',
    totalAmount: 8.50,
    items: [{ id: 'san1', name: 'Club Sandwich', quantity: 1, price: 8.50 }],
    status: 'Preparing',
  },
];
