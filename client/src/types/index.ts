export interface PropertyFilters {
  search?: string;
  propertyType?: string;
  listingType?: string;
  city?: string;
  status?: string;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
}

export interface DashboardStats {
  totalProperties: number;
  activeUsers: number;
  pendingProperties: number;
  monthlyRevenue: number;
  recentActivities: ActivityLog[];
}

export interface ActivityLog {
  id: number;
  userId?: string;
  action: string;
  entityType: string;
  entityId: string;
  details?: any;
  createdAt: string;
}

export const PropertyTypes = {
  arsa: 'Arsa',
  arazi: 'Arazi',
  ev: 'Ev',
  daire: 'Daire',
} as const;

export const ListingTypes = {
  satilik: 'Satılık',
  kiralik: 'Kiralık',
} as const;

export const PropertyStatuses = {
  pending: 'Beklemede',
  active: 'Aktif',
  inactive: 'Pasif',
  sold: 'Satıldı',
  rented: 'Kiralandı',
} as const;

export const UserRoles = {
  user: 'Kullanıcı',
  seller: 'Emlakçı',
  admin: 'Admin',
} as const;

export const Cities = [
  'İstanbul',
  'Ankara',
  'İzmir',
  'Bursa',
  'Antalya',
  'Adana',
  'Konya',
  'Şanlıurfa',
  'Gaziantep',
  'Kayseri',
];
