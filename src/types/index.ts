export type TabKey = 'overview' | 'inventory' | 'orders' | 'analytics';

export type StockStatus = 'in_stock' | 'low_stock' | 'critical' | 'reordered';

export type OrderStatus = 'processing' | 'picked' | 'packed' | 'dispatched' | 'delivered';

export interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  minThreshold: number;
  safetyBuffer: number;
  price: number;
  location: string;
  status: StockStatus;
  velocity: string; // e.g. '42/day'
  lastRestocked: string;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  customer: string;
  itemsCount: number;
  total: number;
  status: OrderStatus;
  timestamp: string;
  priority: 'Normal' | 'High' | 'Urgent';
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'restock' | 'order' | 'alert' | 'transfer';
  badgeColor: string;
}

export interface MetricCard {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  subtext: string;
  iconName: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
  highlightMetric?: string;
  highlightLabel?: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
  details: string[];
  badge: string;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  cta: string;
}

export interface ChartDataPoint {
  date: string;
  sales: number;
  stockLevel: number;
  orders: number;
}
