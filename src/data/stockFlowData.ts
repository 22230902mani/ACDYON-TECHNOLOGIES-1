import type { ProductItem, OrderItem, ActivityItem, MetricCard, FeatureItem, StepItem, PricingTier, ChartDataPoint } from '../types';

export const HERO_METRICS: MetricCard[] = [
  {
    id: 'total-products',
    label: 'Total Products',
    value: '2,480',
    change: '+12.4%',
    trend: 'up',
    subtext: 'Across 3 warehouses',
    iconName: 'Boxes'
  },
  {
    id: 'inventory-value',
    label: 'Inventory Value',
    value: '₹18.6L',
    change: '+8.2%',
    trend: 'up',
    subtext: 'Real-time valuation',
    iconName: 'IndianRupee'
  },
  {
    id: 'low-stock',
    label: 'Low Stock Alerts',
    value: '18',
    change: '-4 items',
    trend: 'down',
    subtext: 'Threshold < 20%',
    iconName: 'AlertTriangle'
  },
  {
    id: 'active-orders',
    label: 'Active Orders',
    value: '324',
    change: '+18.1%',
    trend: 'up',
    subtext: '48 queued dispatch',
    iconName: 'Truck'
  }
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'p-1',
    name: 'Ergonomic Mechanical Keyboard (Pro)',
    sku: 'SKU-7721',
    category: 'Hardware',
    stock: 48,
    minThreshold: 20,
    safetyBuffer: 15,
    price: 4299,
    location: 'Warehouse A · Bay 04',
    status: 'in_stock',
    velocity: '14/day',
    lastRestocked: '2 days ago'
  },
  {
    id: 'p-2',
    name: 'Precision Wireless Mouse M3',
    sku: 'SKU-8842',
    category: 'Hardware',
    stock: 12,
    minThreshold: 25,
    safetyBuffer: 20,
    price: 2199,
    location: 'Warehouse B · Bay 12',
    status: 'low_stock',
    velocity: '22/day',
    lastRestocked: '6 days ago'
  },
  {
    id: 'p-3',
    name: '4K Ultra-Wide Monitor 34-Inch',
    sku: 'SKU-9014',
    category: 'Displays',
    stock: 4,
    minThreshold: 10,
    safetyBuffer: 8,
    price: 38500,
    location: 'Warehouse A · Bay 01',
    status: 'critical',
    velocity: '3/day',
    lastRestocked: '12 days ago'
  },
  {
    id: 'p-4',
    name: 'USB-C Aluminum Hub 8-in-1',
    sku: 'SKU-5109',
    category: 'Accessories',
    stock: 168,
    minThreshold: 40,
    safetyBuffer: 30,
    price: 1850,
    location: 'Warehouse C · Bay 07',
    status: 'in_stock',
    velocity: '36/day',
    lastRestocked: 'Yesterday'
  },
  {
    id: 'p-5',
    name: 'Noise Cancelling Studio Headphones',
    sku: 'SKU-3301',
    category: 'Audio',
    stock: 31,
    minThreshold: 15,
    safetyBuffer: 12,
    price: 8990,
    location: 'Warehouse A · Bay 08',
    status: 'in_stock',
    velocity: '8/day',
    lastRestocked: '4 days ago'
  },
  {
    id: 'p-6',
    name: 'Braided Thunderbolt 4 Cable (2m)',
    sku: 'SKU-6612',
    category: 'Cables',
    stock: 295,
    minThreshold: 60,
    safetyBuffer: 50,
    price: 1290,
    location: 'Warehouse C · Bay 02',
    status: 'in_stock',
    velocity: '45/day',
    lastRestocked: '3 days ago'
  },
  {
    id: 'p-7',
    name: 'Dual Arm Gas-Spring Desk Mount',
    sku: 'SKU-4420',
    category: 'Furniture',
    stock: 14,
    minThreshold: 20,
    safetyBuffer: 15,
    price: 5499,
    location: 'Warehouse B · Bay 03',
    status: 'low_stock',
    velocity: '5/day',
    lastRestocked: '8 days ago'
  },
  {
    id: 'p-8',
    name: 'Smart 6-Outlet Power Strip with Surge',
    sku: 'SKU-1129',
    category: 'Electronics',
    stock: 84,
    minThreshold: 30,
    safetyBuffer: 20,
    price: 2450,
    location: 'Warehouse B · Bay 09',
    status: 'in_stock',
    velocity: '18/day',
    lastRestocked: '5 days ago'
  }
];

export const DEMO_ORDERS: OrderItem[] = [
  {
    id: 'ord-1098',
    orderNumber: 'ORD-2026-1098',
    customer: 'Apex Innovations',
    itemsCount: 14,
    total: 68400,
    status: 'dispatched',
    timestamp: '12 mins ago',
    priority: 'Urgent'
  },
  {
    id: 'ord-1097',
    orderNumber: 'ORD-2026-1097',
    customer: 'Nexus Studio Labs',
    itemsCount: 4,
    total: 18900,
    status: 'packed',
    timestamp: '28 mins ago',
    priority: 'Normal'
  },
  {
    id: 'ord-1096',
    orderNumber: 'ORD-2026-1096',
    customer: 'Quant Retail Hub',
    itemsCount: 32,
    total: 142500,
    status: 'picked',
    timestamp: '45 mins ago',
    priority: 'High'
  },
  {
    id: 'ord-1095',
    orderNumber: 'ORD-2026-1095',
    customer: 'Vanguard Electronics',
    itemsCount: 6,
    total: 26800,
    status: 'processing',
    timestamp: '1 hour ago',
    priority: 'Normal'
  },
  {
    id: 'ord-1094',
    orderNumber: 'ORD-2026-1094',
    customer: 'Helix Digital Tech',
    itemsCount: 9,
    total: 41200,
    status: 'delivered',
    timestamp: '3 hours ago',
    priority: 'Normal'
  }
];

export const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Auto-Reorder Generated',
    description: 'PO #492 created for 50x Precision Wireless Mouse M3',
    time: '4 mins ago',
    type: 'order',
    badgeColor: 'text-indigo-500 bg-indigo-500/10'
  },
  {
    id: 'act-2',
    title: 'Stock Intake Confirmed',
    description: '100x USB-C Aluminum Hub received at Warehouse C',
    time: '22 mins ago',
    type: 'restock',
    badgeColor: 'text-emerald-500 bg-emerald-500/10'
  },
  {
    id: 'act-3',
    title: 'Low Threshold Alert',
    description: '4K Ultra-Wide Monitor reached critical level (4 left)',
    time: '1 hour ago',
    type: 'alert',
    badgeColor: 'text-amber-500 bg-amber-500/10'
  },
  {
    id: 'act-4',
    title: 'Warehouse Transfer Complete',
    description: '20 units transferred from Warehouse A to Warehouse B',
    time: '2 hours ago',
    type: 'transfer',
    badgeColor: 'text-cyan-500 bg-cyan-500/10'
  }
];

export const CHART_DATA_SERIES: ChartDataPoint[] = [
  { date: 'Mon', sales: 42000, stockLevel: 2480, orders: 38 },
  { date: 'Tue', sales: 68000, stockLevel: 2435, orders: 49 },
  { date: 'Wed', sales: 55000, stockLevel: 2410, orders: 41 },
  { date: 'Thu', sales: 89000, stockLevel: 2550, orders: 63 },
  { date: 'Fri', sales: 112000, stockLevel: 2490, orders: 74 },
  { date: 'Sat', sales: 94000, stockLevel: 2460, orders: 58 },
  { date: 'Sun', sales: 76000, stockLevel: 2440, orders: 45 },
  { date: 'Mon', sales: 88000, stockLevel: 2520, orders: 60 },
  { date: 'Tue', sales: 104000, stockLevel: 2490, orders: 71 },
  { date: 'Wed', sales: 98000, stockLevel: 2470, orders: 65 },
  { date: 'Thu', sales: 125000, stockLevel: 2590, orders: 84 },
  { date: 'Fri', sales: 142000, stockLevel: 2540, orders: 92 },
  { date: 'Sat', sales: 118000, stockLevel: 2500, orders: 77 },
  { date: 'Sun', sales: 96000, stockLevel: 2480, orders: 56 }
];

export const WAREHOUSE_DISTRIBUTION = [
  { name: 'Warehouse A (Central Hub)', items: 1140, capacity: '82%', status: 'Optimal' },
  { name: 'Warehouse B (North Regional)', items: 780, capacity: '68%', status: 'Optimal' },
  { name: 'Warehouse C (Express Port)', items: 560, capacity: '91%', status: 'Near Capacity' }
];

export const STOCK_HEALTH_BREAKDOWN = [
  { label: 'Healthy Stock', percentage: 91, count: 2256, color: 'bg-emerald-500' },
  { label: 'Low Stock Buffer', percentage: 6, count: 148, color: 'bg-amber-500' },
  { label: 'Critical / Out', percentage: 2, count: 48, color: 'bg-rose-500' },
  { label: 'Overstocked', percentage: 1, count: 28, color: 'bg-indigo-500' }
];

export const FAST_MOVING_SKUS = [
  { sku: 'SKU-6612', name: 'Thunderbolt 4 Cable (2m)', velocity: '45 units/day', daysLeft: 7, runoutRisk: 'Low' },
  { sku: 'SKU-5109', name: 'USB-C Hub 8-in-1', velocity: '36 units/day', daysLeft: 5, runoutRisk: 'Medium' },
  { sku: 'SKU-8842', name: 'Precision Wireless Mouse M3', velocity: '22 units/day', daysLeft: 1, runoutRisk: 'High' },
  { sku: 'SKU-1129', name: 'Smart Power Strip', velocity: '18 units/day', daysLeft: 5, runoutRisk: 'Low' }
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'realtime-tracking',
    title: 'Real-time Multi-Location Tracking',
    description: 'Instant visibility of every unit across physical warehouses, fulfillment centers, and retail stores with zero sync delays.',
    icon: 'Boxes',
    tag: 'Live Sync',
    highlightMetric: '< 1 sec',
    highlightLabel: 'Sync Latency'
  },
  {
    id: 'automated-reorder',
    title: 'Automated Low-Stock & Safety Alerts',
    description: 'Smart buffer algorithms notify you before stock runs out, automatically generating draft purchase orders with your suppliers.',
    icon: 'BellRing',
    tag: 'Zero Stockouts',
    highlightMetric: '99.4%',
    highlightLabel: 'Fulfillment Rate'
  },
  {
    id: 'sales-procurement',
    title: 'Integrated Order Fulfillment',
    description: 'Seamlessly link customer sales orders directly to inventory batches, barcode pick-lists, and courier dispatch stages.',
    icon: 'ArrowLeftRight',
    tag: 'Workflow',
    highlightMetric: '3x Faster',
    highlightLabel: 'Pick & Pack Speed'
  },
  {
    id: 'barcode-support',
    title: 'Mobile Barcode & QR Code Scanning',
    description: 'Audit cycle counts, receive supplier shipments, and verify outbound dispatches using any smartphone camera or handheld scanner.',
    icon: 'ScanBarcode',
    tag: 'Hardware-Free',
    highlightMetric: '100%',
    highlightLabel: 'Barcode Accuracy'
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Stock Velocity & Forecasting',
    description: 'Detect seasonal demand spikes, eliminate slow-moving dead inventory, and optimize cash flow with predictive trend curves.',
    icon: 'TrendingUp',
    tag: 'Smart Forecasts',
    highlightMetric: '30 Days',
    highlightLabel: 'Forward Demand Model'
  },
  {
    id: 'role-based-access',
    title: 'Granular Role-Based Permissions',
    description: 'Empower warehouse staff to scan and pack while restricting purchase order approvals and financial valuations to management.',
    icon: 'ShieldCheck',
    tag: 'Enterprise Security',
    highlightMetric: 'Custom',
    highlightLabel: 'Role Matrices'
  }
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Connect your inventory in minutes',
    description: 'Import your existing catalogue via one-click CSV upload, integrate your online store, or scan existing product barcodes.',
    details: [
      'Universal CSV/Excel mapper with auto column detection',
      'Direct API sync with ecommerce and POS endpoints',
      'Instant barcode & SKU auto-generation'
    ],
    badge: 'Step 1 · Setup'
  },
  {
    step: '02',
    title: 'Track stock across every channel live',
    description: 'As orders arrive and shipments land, StockFlow updates warehouse counts in real time, preventing double selling and inventory discrepancies.',
    details: [
      'Multi-warehouse bin & aisle location mapping',
      'Batch, serial number, and expiry date tracking',
      'Instant stock transfer manifests between hubs'
    ],
    badge: 'Step 2 · Operations'
  },
  {
    step: '03',
    title: 'Make confident, data-driven decisions',
    description: 'Automate supplier reorders before items dip below safety buffer and identify high-margin winners with actionable velocity reports.',
    details: [
      'Dynamic reorder quantity suggestions based on lead times',
      'Dead stock and capital lockup warnings',
      'Automated PDF purchase orders delivered directly to vendors'
    ],
    badge: 'Step 3 · Growth'
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for small retailers and boutique shops getting off spreadsheets.',
    monthlyPrice: 1999,
    annualPrice: 1599,
    features: [
      'Up to 1,000 active SKUs',
      '1 Warehouse location',
      '2 Team user accounts',
      'Barcode & QR scanning app',
      'Standard low-stock email alerts',
      'CSV export & basic reports'
    ],
    cta: 'Start Free Trial'
  },
  {
    id: 'growth',
    name: 'Growth & Scaling',
    description: 'For fast-growing multichannel businesses managing multiple storage hubs.',
    monthlyPrice: 4999,
    annualPrice: 3999,
    popular: true,
    features: [
      'Up to 15,000 active SKUs',
      'Up to 5 Warehouse locations',
      '10 Team seats with role permissions',
      'Automated purchase order creation',
      'Predictive velocity forecasting',
      'Priority live chat support',
      'API & POS integrations'
    ],
    cta: 'Start 14-Day Pro Trial'
  },
  {
    id: 'enterprise',
    name: 'Scale & Enterprise',
    description: 'Full custom control, dedicated account manager, and high-volume pipelines.',
    monthlyPrice: 12999,
    annualPrice: 9999,
    features: [
      'Unlimited SKUs & Warehouses',
      'Unlimited team accounts',
      'Custom ERP & EDI workflows',
      'Dedicated migration specialist',
      '99.99% uptime SLA guarantee',
      'Tailored staff training sessions'
    ],
    cta: 'Contact Solutions'
  }
];
