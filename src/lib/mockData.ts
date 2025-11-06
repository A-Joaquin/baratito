export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  storeName: string;
  category: string;
  distance: number;
  image: string;
  location: { lat: number; lng: number };
  terms: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'offer' | 'favorite';
  timestamp: string;
  isRead: boolean;
}

export const mockOffers: Offer[] = [
  {
    id: '1',
    title: '50% de Descuento en Todo',
    description: 'Obtén 50% de descuento en todos los artículos de moda. ¡Oferta por tiempo limitado!',
    discount: '50%',
    storeName: 'Fashion Zone',
    category: 'Moda',
    distance: 0.5,
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYwMzg0NTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    location: { lat: -17.3935, lng: -66.1570 },
    terms: 'Válido hasta fin de mes. No se puede combinar con otras ofertas.'
  },
  {
    id: '2',
    title: 'Compra 2 Lleva 3',
    description: '¡Compra cualquier 2 artículos y obtén el tercero completamente gratis!',
    discount: 'BOGO',
    storeName: 'TechMart',
    category: 'Electrónica',
    distance: 1.2,
    image: 'https://images.unsplash.com/photo-1717295248521-4c1f2b6bcd6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGdhZGdldHN8ZW58MXx8fHwxNzYwNDAwODEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    location: { lat: -17.3895, lng: -66.1580 },
    terms: 'Válido en artículos seleccionados.'
  },
  {
    id: '3',
    title: '30% Off Noche de Pizza',
    description: '¡Todos los martes - 30% de descuento en todas las pizzas!',
    discount: '30%',
    storeName: 'Pizza Palace',
    category: 'Comida',
    distance: 0.8,
    image: 'https://images.unsplash.com/photo-1532795986-dbef1643a596?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMGRlYWxzJTIwZGlzY291bnR8ZW58MXx8fHwxNzYwNDgxMDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    location: { lat: -17.3845, lng: -66.1650 },
    terms: 'Válido todos los martes. Para comer en local o para llevar.'
  },
  {
    id: '4',
    title: 'Oferta Especial en Hogar',
    description: 'Obtén 40% de descuento en todos los artículos para el hogar',
    discount: '40%',
    storeName: 'Home Essentials',
    category: 'Hogar',
    distance: 2.1,
    image: 'https://images.unsplash.com/photo-1671750145942-da9fed292290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9yZSUyMHJldGFpbHxlbnwxfHx8fDE3NjA0ODMxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    location: { lat: -17.4015, lng: -66.1520 },
    terms: 'Válido hasta fin de temporada.'
  },
  {
    id: '5',
    title: 'Venta Flash - 25% Off',
    description: 'Venta flash por tiempo limitado en toda la electrónica',
    discount: '25%',
    storeName: 'Gadget World',
    category: 'Electrónica',
    distance: 1.5,
    image: 'https://images.unsplash.com/photo-1717295248521-4c1f2b6bcd6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGdhZGdldHN8ZW58MXx8fHwxNzYwNDAwODEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    location: { lat: -17.3970, lng: -66.1620 },
    terms: 'Hasta agotar existencias. Sin devoluciones.'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Nueva Oferta Cerca',
    message: '¡Fashion Zone tiene una nueva oferta del 50% a solo 0.5km de distancia!',
    type: 'offer',
    timestamp: 'hace 2 horas',
    isRead: false
  },
  {
    id: '2',
    title: 'Oferta Especial en Hogar',
    message: 'Home Essentials tiene un 40% de descuento en artículos para el hogar',
    type: 'offer',
    timestamp: 'hace 5 horas',
    isRead: false
  },
  {
    id: '3',
    title: 'Alerta de Tienda Favorita',
    message: '¡Pizza Palace acaba de agregar un nuevo descuento!',
    type: 'favorite',
    timestamp: 'hace 1 día',
    isRead: true
  }
];

export const categories = [
  'Todas',
  'Comida',
  'Moda',
  'Electrónica',
  'Hogar',
  'Belleza',
  'Deportes',
  'Libros'
];

// Vendor/Store Types
export interface Store {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  schedule: string;
  address: string;
  location: { lat: number; lng: number };
  vendorId: string;
}

export interface VendorPromotion {
  id: string;
  storeId: string;
  storeName: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  category: string;
  visibility: 'free' | 'premium';
  startDate: string;
  endDate: string;
  status: 'active' | 'inactive' | 'expired';
  views?: number;
  clicks?: number;
}

export interface VendorStats {
  totalViews: number;
  totalClicks: number;
  nearbyUsers: number;
  weeklyPerformance: { day: string; views: number; clicks: number }[];
}

// Mock Stores (Cochabamba, Bolivia)
export const mockStores: Store[] = [
  {
    id: 's1',
    name: 'Fashion Zone',
    category: 'Moda',
    description: 'Tu destino para la moda más trendy',
    logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    schedule: 'Lun-Sáb: 9:00-21:00, Dom: 10:00-18:00',
    address: 'Av. Heroínas 123, Centro, Cochabamba',
    location: { lat: -17.3935, lng: -66.1570 },
    vendorId: 'v1'
  },
  {
    id: 's2',
    name: 'Pizza Palace',
    category: 'Comida',
    description: 'Las mejores pizzas artesanales de la ciudad',
    logo: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    schedule: 'Todos los días: 11:00-23:00',
    address: 'Av. Blanco Galindo 1450, Cochabamba',
    location: { lat: -17.3845, lng: -66.1650 },
    vendorId: 'v1'
  },
  {
    id: 's3',
    name: 'TechMart',
    category: 'Electrónica',
    description: 'Lo último en tecnología y gadgets',
    logo: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400',
    schedule: 'Lun-Dom: 10:00-20:00',
    address: 'Av. América 567, Cochabamba',
    location: { lat: -17.3895, lng: -66.1580 },
    vendorId: 'v2'
  },
  {
    id: 's4',
    name: 'Home Essentials',
    category: 'Hogar',
    description: 'Todo para tu hogar en un solo lugar',
    logo: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400',
    schedule: 'Lun-Sáb: 9:00-19:00',
    address: 'Av. Circunvalación 890, Cochabamba',
    location: { lat: -17.4015, lng: -66.1520 },
    vendorId: 'v3'
  },
  {
    id: 's5',
    name: 'Gadget World',
    category: 'Electrónica',
    description: 'El mundo de los gadgets a tu alcance',
    logo: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400',
    schedule: 'Mar-Dom: 10:00-21:00',
    address: 'Av. Oquendo 234, Cochabamba',
    location: { lat: -17.3970, lng: -66.1620 },
    vendorId: 'v4'
  }
];

// Mock Vendor Promotions
export const mockVendorPromotions: VendorPromotion[] = [
  {
    id: 'vp1',
    storeId: 's1',
    storeName: 'Fashion Zone',
    title: '50% de Descuento en Todo',
    description: 'Obtén 50% de descuento en todos los artículos de moda. ¡Oferta por tiempo limitado!',
    discount: '50%',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=800',
    category: 'Moda',
    visibility: 'free',
    startDate: '2025-10-15',
    endDate: '2025-10-31',
    status: 'active',
    views: 1247,
    clicks: 342
  },
  {
    id: 'vp2',
    storeId: 's2',
    storeName: 'Pizza Palace',
    title: '30% Off Noche de Pizza',
    description: '¡Todos los martes - 30% de descuento en todas las pizzas!',
    discount: '30%',
    image: 'https://images.unsplash.com/photo-1532795986-dbef1643a596?w=800',
    category: 'Comida',
    visibility: 'free',
    startDate: '2025-10-01',
    endDate: '2025-11-30',
    status: 'active',
    views: 892,
    clicks: 215
  }
];

// Mock Vendor Stats
export const mockVendorStats: VendorStats = {
  totalViews: 2139,
  totalClicks: 557,
  nearbyUsers: 1523,
  weeklyPerformance: [
    { day: 'Lun', views: 245, clicks: 67 },
    { day: 'Mar', views: 312, clicks: 89 },
    { day: 'Mié', views: 298, clicks: 75 },
    { day: 'Jue', views: 356, clicks: 102 },
    { day: 'Vie', views: 423, clicks: 134 },
    { day: 'Sáb', views: 389, clicks: 78 },
    { day: 'Dom', views: 116, clicks: 12 }
  ]
};