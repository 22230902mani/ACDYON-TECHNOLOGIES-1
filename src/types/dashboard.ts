export type DashboardView =
  | 'dashboard'
  | 'inventory'
  | 'orders'
  | 'suppliers'
  | 'analytics'
  | 'notifications'
  | 'profile'
  | 'settings';

export type ProductStatus = 'in_stock' | 'low_stock' | 'critical';

export interface DashboardProduct {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  quantity: number;
  minThreshold: number;
  supplier: string;
  location: string;
  status: ProductStatus;
  lastRestocked: string;
  velocity: string;
}

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

export interface DashboardOrder {
  id: string;
  orderNumber: string;
  customer: string;
  product: string;
  quantity: number;
  amount: number;
  status: OrderStatus;
  date: string;
}

export interface Supplier {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  productsSupplied: string[];
  status: 'Active' | 'Under Review' | 'Inactive';
  leadTimeDays: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'warning' | 'info' | 'success' | 'alert';
  read: boolean;
}

export interface DashboardStats {
  totalProducts: number;
  totalInventoryValue: number;
  lowStockCount: number;
  totalOrdersCount: number;
  monthlyRevenue: number;
  activeWarehouses: number;
}
