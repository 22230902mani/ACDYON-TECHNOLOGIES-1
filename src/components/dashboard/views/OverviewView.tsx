import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Package,
  IndianRupee,
  AlertTriangle,
  ShoppingCart,
  ArrowRight,
  Plus,
  Boxes,
  CheckCircle2
} from 'lucide-react';
import { CountUpNumber } from '../../animations/CountUpNumber';
import type { DashboardStats, DashboardProduct, DashboardOrder } from '../../../types/dashboard';

interface OverviewViewProps {
  stats: DashboardStats;
  products: DashboardProduct[];
  orders: DashboardOrder[];
  onNavigate: (view: 'inventory' | 'orders' | 'suppliers' | 'analytics') => void;
  onOpenAddProduct: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  stats,
  products,
  orders,
  onNavigate,
  onOpenAddProduct
}) => {
  const shouldReduceMotion = useReducedMotion();
  const recentOrders = orders.slice(0, 5);
  const lowStockProducts = products.filter(
    (p) => p.status === 'low_stock' || p.status === 'critical'
  );

  const statCards = [
    {
      title: 'TOTAL PRODUCTS',
      numericValue: stats.totalProducts,
      isCurrency: false,
      subtext: 'Catalog SKUs tracked',
      icon: Package,
      iconColor: 'text-[#2563EB] dark:text-[#60A5FA]',
      containerBg: 'bg-[#EFF6FF] dark:bg-[#1E293B]',
      containerBorder: 'border-[#BFDBFE] dark:border-[#334155]'
    },
    {
      title: 'INVENTORY VALUE',
      numericValue: stats.totalInventoryValue,
      isCurrency: true,
      subtext: 'Asset valuation in stock',
      icon: IndianRupee,
      iconColor: 'text-[#16A34A] dark:text-[#4ADE80]',
      containerBg: 'bg-[#F0FDF4] dark:bg-[#064E3B]/30',
      containerBorder: 'border-[#BBF7D0] dark:border-[#065F46]'
    },
    {
      title: 'LOW STOCK',
      numericValue: stats.lowStockCount,
      isCurrency: false,
      subtext: 'Requires immediate reorder',
      icon: AlertTriangle,
      iconColor: 'text-[#F97316] dark:text-[#FB923C]',
      containerBg: 'bg-[#FFF7ED] dark:bg-[#7C2D12]/30',
      containerBorder: 'border-[#FED7AA] dark:border-[#9A3412]'
    },
    {
      title: 'TOTAL ORDERS',
      numericValue: stats.totalOrdersCount,
      isCurrency: false,
      subtext: `₹${stats.monthlyRevenue.toLocaleString('en-IN')} revenue`,
      icon: ShoppingCart,
      iconColor: 'text-[#0F172A] dark:text-[#F8FAFC]',
      containerBg: 'bg-[#F1F5F9] dark:bg-[#1E293B]',
      containerBorder: 'border-[#E2E8F0] dark:border-[#334155]'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Actions Bar */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm"
      >
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              Operations Command Center
            </h2>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#1E293B] text-[#1D4ED8] dark:text-[#60A5FA] border border-[#BFDBFE] dark:border-[#334155] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse"></span>
              Real-Time Feed
            </span>
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
            Monitor stock safety levels, fulfill customer shipments, and control inventory valuation.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <motion.button
            whileHover={shouldReduceMotion ? {} : { y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onOpenAddProduct}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] transition-colors flex items-center gap-2 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </motion.button>

          <motion.button
            whileHover={shouldReduceMotion ? {} : { y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => onNavigate('inventory')}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Boxes className="w-4 h-4 text-[#2563EB] dark:text-[#F97316]" />
            <span>View Catalog</span>
          </motion.button>
        </div>
      </motion.div>

      {/* 4 Solid Statistics Cards with CountUp */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: shouldReduceMotion ? 0 : idx * 0.05 }}
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              className="p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {card.title}
                </span>
                <div className={`p-2 rounded-lg ${card.containerBg} ${card.containerBorder} border ${card.iconColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-[#0F172A] dark:text-[#F5F3EE] tracking-tight">
                {card.isCurrency ? (
                  <span>
                    ₹<CountUpNumber value={card.numericValue} formatIndian duration={1.4} />
                  </span>
                ) : (
                  <CountUpNumber value={card.numericValue} formatIndian duration={1.2} />
                )}
              </div>
              <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">
                {card.subtext}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid: Recent Orders & Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders (2 cols) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="lg:col-span-2 p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
            <div>
              <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Recent Outbound Orders</h3>
              <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Real-time customer dispatch and shipment status</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="text-xs font-bold text-[#2563EB] dark:text-[#F97316] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#E2E8F0] dark:divide-[#2A3036] overflow-x-auto">
            {recentOrders.map((order, oIdx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: shouldReduceMotion ? 0 : 0.15 + oIdx * 0.04 }}
                className="py-3.5 flex items-center justify-between gap-4 text-xs hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]/50 px-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#BFDBFE] dark:border-[#334155] flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0 font-mono text-[10px] font-bold">
                    PO
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">{order.customer}</div>
                    <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] truncate font-mono">
                      {order.orderNumber} · {order.product} ({order.quantity} units)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-bold text-[#0F172A] dark:text-[#F5F3EE] font-mono">
                    ₹{order.amount.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                      order.status === 'completed'
                        ? 'bg-[#F0FDF4] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#BBF7D0] dark:border-[#065F46]'
                        : order.status === 'processing'
                        ? 'bg-[#EFF6FF] dark:bg-[#1E293B] text-[#1D4ED8] dark:text-[#60A5FA] border border-[#BFDBFE] dark:border-[#334155]'
                        : order.status === 'pending'
                        ? 'bg-[#FFF7ED] dark:bg-[#7C2D12]/40 text-[#C2410C] dark:text-[#FB923C] border border-[#FED7AA] dark:border-[#9A3412]'
                        : 'bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stock Alerts Feed (1 col) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
            <div>
              <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Stock Alerts</h3>
              <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">SKUs below minimum safety buffer</p>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]">
              {lowStockProducts.length} Attention
            </span>
          </div>

          <div className="space-y-3">
            {lowStockProducts.length > 0 ? (
              lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE] truncate max-w-[160px]">
                      {p.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        p.status === 'critical'
                          ? 'bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]'
                          : 'bg-[#FFF7ED] dark:bg-[#7C2D12]/40 text-[#C2410C] dark:text-[#FB923C] border border-[#FED7AA] dark:border-[#9A3412]'
                      }`}
                    >
                      {p.quantity} units (min {p.minThreshold})
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#A7AAA8]">
                    <span className="font-mono">{p.sku}</span>
                    <span>Supplier: {p.supplier.split(' ')[0]}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-[#64748B] dark:text-[#A7AAA8] space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#16A34A] mx-auto" />
                <p>All stock levels are optimal and above minimum buffers.</p>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('inventory')}
              className="w-full py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-[#F8FAFC] dark:bg-[#12161A] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Manage All Inventory</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F97316]" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
