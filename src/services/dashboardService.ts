import type {
  DashboardProduct,
  DashboardOrder,
  Supplier,
  NotificationItem,
  DashboardStats
} from '../types/dashboard';

interface UserWorkspaceData {
  products: DashboardProduct[];
  orders: DashboardOrder[];
  suppliers: Supplier[];
  notifications: NotificationItem[];
}

const STORAGE_PREFIX = 'stockflow_workspace_';

function getDefaultWorkspaceData(): UserWorkspaceData {
  const products: DashboardProduct[] = [
    {
      id: 'prod-1',
      name: 'Ultra-Wide Curved Monitor 34"',
      sku: 'SKU-DISP-001',
      category: 'Displays',
      price: 42999,
      quantity: 14,
      minThreshold: 10,
      supplier: 'Apex Display Solutions',
      location: 'Warehouse A · Row 04',
      status: 'in_stock',
      lastRestocked: '2024-08-10',
      velocity: '8/day'
    },
    {
      id: 'prod-2',
      name: 'Wireless Mechanical Keyboard RGB',
      sku: 'SKU-ACC-004',
      category: 'Accessories',
      price: 6499,
      quantity: 6,
      minThreshold: 15,
      supplier: 'Quantum Tech Supplies',
      location: 'Warehouse B · Bin 12',
      status: 'low_stock',
      lastRestocked: '2024-08-01',
      velocity: '18/day'
    },
    {
      id: 'prod-3',
      name: 'Thunderbolt 4 Docking Station',
      sku: 'SKU-HARD-009',
      category: 'Hardware',
      price: 18999,
      quantity: 2,
      minThreshold: 8,
      supplier: 'NexGen Components Ltd',
      location: 'Warehouse A · Row 02',
      status: 'critical',
      lastRestocked: '2024-07-28',
      velocity: '12/day'
    },
    {
      id: 'prod-4',
      name: 'Noise-Cancelling Studio Headset',
      sku: 'SKU-AUD-012',
      category: 'Audio',
      price: 14500,
      quantity: 48,
      minThreshold: 12,
      supplier: 'Vocalis Acoustics',
      location: 'Warehouse C · Bin 08',
      status: 'in_stock',
      lastRestocked: '2024-08-14',
      velocity: '14/day'
    },
    {
      id: 'prod-5',
      name: 'Ergonomic Mesh Task Chair Pro',
      sku: 'SKU-FURN-022',
      category: 'Furniture',
      price: 24999,
      quantity: 9,
      minThreshold: 10,
      supplier: 'Form & Function Works',
      location: 'Warehouse A · Floor 1',
      status: 'low_stock',
      lastRestocked: '2024-08-04',
      velocity: '5/day'
    },
    {
      id: 'prod-6',
      name: 'Braided 100W USB-C Cable (2m)',
      sku: 'SKU-CAB-003',
      category: 'Cables',
      price: 899,
      quantity: 180,
      minThreshold: 50,
      supplier: 'Quantum Tech Supplies',
      location: 'Warehouse B · Bin 03',
      status: 'in_stock',
      lastRestocked: '2024-08-15',
      velocity: '35/day'
    }
  ];

  const orders: DashboardOrder[] = [
    {
      id: 'ord-101',
      orderNumber: 'ORD-8492',
      customer: 'Infosys Corp - IT Dept',
      product: 'Ultra-Wide Curved Monitor 34"',
      quantity: 4,
      amount: 171996,
      status: 'processing',
      date: '2024-08-18'
    },
    {
      id: 'ord-102',
      orderNumber: 'ORD-8491',
      customer: 'Zerodha Tech Labs',
      product: 'Thunderbolt 4 Docking Station',
      quantity: 2,
      amount: 37998,
      status: 'completed',
      date: '2024-08-17'
    },
    {
      id: 'ord-103',
      orderNumber: 'ORD-8490',
      customer: 'Swiggy Operations Hub',
      product: 'Wireless Mechanical Keyboard RGB',
      quantity: 8,
      amount: 51992,
      status: 'pending',
      date: '2024-08-17'
    },
    {
      id: 'ord-104',
      orderNumber: 'ORD-8489',
      customer: 'Razorpay Design Studio',
      product: 'Noise-Cancelling Studio Headset',
      quantity: 6,
      amount: 87000,
      status: 'completed',
      date: '2024-08-16'
    },
    {
      id: 'ord-105',
      orderNumber: 'ORD-8488',
      customer: 'KredX Logistics',
      product: 'Braided 100W USB-C Cable (2m)',
      quantity: 25,
      amount: 22475,
      status: 'completed',
      date: '2024-08-15'
    }
  ];

  const suppliers: Supplier[] = [
    {
      id: 'sup-1',
      name: 'Rohan Sharma',
      company: 'Apex Display Solutions',
      email: 'rohan.s@apexdisplays.in',
      phone: '+91 98450 11223',
      productsSupplied: ['Displays', 'Monitors'],
      status: 'Active',
      leadTimeDays: 4
    },
    {
      id: 'sup-2',
      name: 'Ananya Verma',
      company: 'Quantum Tech Supplies',
      email: 'ananya@quantumtech.io',
      phone: '+91 98112 33445',
      productsSupplied: ['Accessories', 'Cables'],
      status: 'Active',
      leadTimeDays: 2
    },
    {
      id: 'sup-3',
      name: 'Vikram Mehta',
      company: 'NexGen Components Ltd',
      email: 'v.mehta@nexgencomp.com',
      phone: '+91 97234 55667',
      productsSupplied: ['Hardware', 'Docks'],
      status: 'Under Review',
      leadTimeDays: 7
    },
    {
      id: 'sup-4',
      name: 'Priya Nambiar',
      company: 'Vocalis Acoustics',
      email: 'priya@vocalis.in',
      phone: '+91 99887 66554',
      productsSupplied: ['Audio', 'Microphones'],
      status: 'Active',
      leadTimeDays: 3
    }
  ];

  const notifications: NotificationItem[] = [
    {
      id: 'notif-1',
      title: 'Critical Stock Alert',
      message: 'Thunderbolt 4 Docking Station is critically low (2 units left, threshold 8).',
      time: '10 minutes ago',
      type: 'alert',
      read: false
    },
    {
      id: 'notif-2',
      title: 'Low Stock Warning',
      message: 'Wireless Mechanical Keyboard RGB has 6 units remaining (threshold 15).',
      time: '1 hour ago',
      type: 'warning',
      read: false
    },
    {
      id: 'notif-3',
      title: 'New Order Received',
      message: 'Order ORD-8492 for ₹1,71,996 from Infosys Corp is in processing queue.',
      time: '3 hours ago',
      type: 'info',
      read: false
    },
    {
      id: 'notif-4',
      title: 'PO Batch Restock Confirmed',
      message: 'Purchase order for 50 Braided Cables fulfilled by Quantum Tech Supplies.',
      time: 'Yesterday',
      type: 'success',
      read: true
    }
  ];

  return { products, orders, suppliers, notifications };
}

class DashboardService {
  private getStorageKey(userId: string): string {
    return `${STORAGE_PREFIX}${userId}`;
  }

  private getData(userId: string): UserWorkspaceData {
    try {
      const key = this.getStorageKey(userId);
      const stored = localStorage.getItem(key);
      if (!stored) {
        const defaults = getDefaultWorkspaceData();
        localStorage.setItem(key, JSON.stringify(defaults));
        return defaults;
      }
      return JSON.parse(stored) as UserWorkspaceData;
    } catch {
      return getDefaultWorkspaceData();
    }
  }

  private saveData(userId: string, data: UserWorkspaceData): void {
    localStorage.setItem(this.getStorageKey(userId), JSON.stringify(data));
  }

  // --- PRODUCTS ---
  getProducts(userId: string): DashboardProduct[] {
    return this.getData(userId).products;
  }

  addProduct(userId: string, product: Omit<DashboardProduct, 'id' | 'status' | 'lastRestocked' | 'velocity'>): DashboardProduct {
    const data = this.getData(userId);
    const status = product.quantity === 0
      ? 'critical'
      : product.quantity <= product.minThreshold
      ? 'low_stock'
      : 'in_stock';

    const newProd: DashboardProduct = {
      ...product,
      id: `prod_${Date.now()}`,
      status,
      lastRestocked: new Date().toISOString().split('T')[0],
      velocity: '10/day'
    };

    data.products.unshift(newProd);

    // Auto notification if low stock
    if (status === 'low_stock' || status === 'critical') {
      data.notifications.unshift({
        id: `notif_${Date.now()}`,
        title: status === 'critical' ? 'Critical Stock Alert' : 'Low Stock Warning',
        message: `${newProd.name} added with ${newProd.quantity} units (minimum threshold: ${newProd.minThreshold}).`,
        time: 'Just now',
        type: status === 'critical' ? 'alert' : 'warning',
        read: false
      });
    }

    this.saveData(userId, data);
    return newProd;
  }

  updateProduct(userId: string, id: string, updates: Partial<DashboardProduct>): DashboardProduct {
    const data = this.getData(userId);
    const index = data.products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Product not found.');

    const current = data.products[index];
    const newQty = updates.quantity !== undefined ? updates.quantity : current.quantity;
    const newMin = updates.minThreshold !== undefined ? updates.minThreshold : current.minThreshold;

    const status = newQty === 0 ? 'critical' : newQty <= newMin ? 'low_stock' : 'in_stock';

    const updated: DashboardProduct = {
      ...current,
      ...updates,
      status
    };

    data.products[index] = updated;
    this.saveData(userId, data);
    return updated;
  }

  deleteProduct(userId: string, id: string): void {
    const data = this.getData(userId);
    data.products = data.products.filter((p) => p.id !== id);
    this.saveData(userId, data);
  }

  // --- ORDERS ---
  getOrders(userId: string): DashboardOrder[] {
    return this.getData(userId).orders;
  }

  addOrder(userId: string, order: Omit<DashboardOrder, 'id' | 'orderNumber' | 'date'>): DashboardOrder {
    const data = this.getData(userId);
    const newOrder: DashboardOrder = {
      ...order,
      id: `ord_${Date.now()}`,
      orderNumber: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0]
    };

    data.orders.unshift(newOrder);

    data.notifications.unshift({
      id: `notif_${Date.now()}`,
      title: 'New Order Placed',
      message: `Order ${newOrder.orderNumber} for ${newOrder.customer} (₹${newOrder.amount.toLocaleString('en-IN')}) received.`,
      time: 'Just now',
      type: 'info',
      read: false
    });

    this.saveData(userId, data);
    return newOrder;
  }

  updateOrderStatus(userId: string, orderId: string, status: DashboardOrder['status']): void {
    const data = this.getData(userId);
    const order = data.orders.find((o) => o.id === orderId);
    if (order) {
      order.status = status;
      this.saveData(userId, data);
    }
  }

  deleteOrder(userId: string, id: string): void {
    const data = this.getData(userId);
    data.orders = data.orders.filter((o) => o.id !== id);
    this.saveData(userId, data);
  }

  // --- SUPPLIERS ---
  getSuppliers(userId: string): Supplier[] {
    return this.getData(userId).suppliers;
  }

  addSupplier(userId: string, supplier: Omit<Supplier, 'id'>): Supplier {
    const data = this.getData(userId);
    const newSup: Supplier = {
      ...supplier,
      id: `sup_${Date.now()}`
    };
    data.suppliers.unshift(newSup);
    this.saveData(userId, data);
    return newSup;
  }

  updateSupplier(userId: string, id: string, updates: Partial<Supplier>): Supplier {
    const data = this.getData(userId);
    const index = data.suppliers.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Supplier not found.');

    data.suppliers[index] = { ...data.suppliers[index], ...updates };
    this.saveData(userId, data);
    return data.suppliers[index];
  }

  deleteSupplier(userId: string, id: string): void {
    const data = this.getData(userId);
    data.suppliers = data.suppliers.filter((s) => s.id !== id);
    this.saveData(userId, data);
  }

  // --- NOTIFICATIONS ---
  getNotifications(userId: string): NotificationItem[] {
    return this.getData(userId).notifications;
  }

  markNotificationAsRead(userId: string, notifId: string): void {
    const data = this.getData(userId);
    const notif = data.notifications.find((n) => n.id === notifId);
    if (notif) {
      notif.read = true;
      this.saveData(userId, data);
    }
  }

  markAllNotificationsAsRead(userId: string): void {
    const data = this.getData(userId);
    data.notifications.forEach((n) => (n.read = true));
    this.saveData(userId, data);
  }

  clearAllNotifications(userId: string): void {
    const data = this.getData(userId);
    data.notifications = [];
    this.saveData(userId, data);
  }

  // --- STATS ---
  getStats(userId: string): DashboardStats {
    const data = this.getData(userId);
    const totalProducts = data.products.length;
    const totalInventoryValue = data.products.reduce((acc, p) => acc + p.price * p.quantity, 0);
    const lowStockCount = data.products.filter((p) => p.status === 'low_stock' || p.status === 'critical').length;
    const totalOrdersCount = data.orders.length;
    const monthlyRevenue = data.orders.reduce((acc, o) => acc + o.amount, 0);

    return {
      totalProducts,
      totalInventoryValue,
      lowStockCount,
      totalOrdersCount,
      monthlyRevenue,
      activeWarehouses: 3
    };
  }

  // Reset demo data helper
  resetWorkspaceData(userId: string): void {
    const defaults = getDefaultWorkspaceData();
    this.saveData(userId, defaults);
  }
}

export const dashboardService = new DashboardService();
