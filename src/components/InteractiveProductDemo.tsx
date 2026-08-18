import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Boxes,
  ShoppingCart,
  BarChart3,
  Search,
  TrendingUp,
  AlertTriangle,
  Warehouse,
  Sparkles,
  PackageCheck
} from 'lucide-react';
import {
  INITIAL_PRODUCTS,
  DEMO_ORDERS,
  WAREHOUSE_DISTRIBUTION,
  STOCK_HEALTH_BREAKDOWN,
  FAST_MOVING_SKUS
} from '../data/stockFlowData';
import type { TabKey, ProductItem, OrderStatus } from '../types';

interface InteractiveProductDemoProps {
  onQuickRestock: (product: ProductItem) => void;
}

export const InteractiveProductDemo: React.FC<InteractiveProductDemoProps> = ({
  onQuickRestock
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inventorySearch, setInventorySearch] = useState('');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [selectedOrderStatus, setSelectedOrderStatus] = useState<string>('all');

  const tabs = [
    { id: 'overview' as TabKey, label: 'Overview', icon: LayoutDashboard },
    { id: 'inventory' as TabKey, label: 'Live Inventory', icon: Boxes },
    { id: 'orders' as TabKey, label: 'Order Pipeline', icon: ShoppingCart },
    { id: 'analytics' as TabKey, label: 'Stock Intelligence', icon: BarChart3 }
  ];

  const categories = ['All', 'Hardware', 'Displays', 'Accessories', 'Audio', 'Cables', 'Furniture', 'Electronics'];

  // Inventory filter logic
  const filteredProducts = INITIAL_PRODUCTS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
      item.sku.toLowerCase().includes(inventorySearch.toLowerCase());
    const matchesLowStock = onlyLowStock ? item.status === 'low_stock' || item.status === 'critical' : true;
    return matchesCategory && matchesSearch && matchesLowStock;
  });

  // Orders filter logic
  const filteredOrders = DEMO_ORDERS.filter((order) => {
    if (selectedOrderStatus === 'all') return true;
    return order.status === selectedOrderStatus;
  });

  const getOrderStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'processing':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] dark:bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#3B82F6] border border-[#BFDBFE] dark:border-[#2563EB]/30">Processing</span>;
      case 'picked':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#C2410C] dark:text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/30">Picked</span>;
      case 'packed':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#D97706] dark:text-[#EAB308] border border-[#FED7AA] dark:border-[#F97316]/30">Packed</span>;
      case 'dispatched':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] dark:bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA] border border-[#BFDBFE] dark:border-[#2563EB]/30">Dispatched</span>;
      case 'delivered':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#15803D] dark:text-[#22C55E] border border-[#BBF7D0] dark:border-[#16A34A]/30">Delivered</span>;
    }
  };

  return (
    <section id="product-demo" className="py-20 md:py-28 relative scroll-mt-20 bg-[#F8FAFC] dark:bg-[#0B0D0F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 text-xs font-bold text-[#F97316]">
            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Interactive Product Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE]">
            Built for how modern teams actually operate.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto">
            Switch tabs below to test live stock operations, automated low-threshold alerts, order fulfillment pipelines, and predictive metrics.
          </p>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] shadow-xs overflow-x-auto max-w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  type="button"
                  className={`relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPillDemo"
                      className="absolute inset-0 bg-[#F97316] rounded-xl"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Workspace Container */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#2A3036] bg-white dark:bg-[#12161A] shadow-xl overflow-hidden min-h-[520px]">
          <AnimatePresence mode="wait">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <motion.div
                key="tab-overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-5 sm:p-7 md:p-8 space-y-6"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                      Operations Control Center
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A7AAA8]">
                      Multi-location stock distribution & automated replenishment status
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#15803D] dark:text-[#22C55E] border border-[#BBF7D0] dark:border-[#16A34A]/30">
                      3 Warehouses Active
                    </span>
                  </div>
                </div>

                {/* Warehouse Location Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {WAREHOUSE_DISTRIBUTION.map((wh) => (
                    <div
                      key={wh.name}
                      className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-1.5">
                          <Warehouse className="w-3.5 h-3.5 text-[#F97316]" />
                          {wh.name}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#CBD5E1] dark:border-[#2A3036]">
                          {wh.status}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-[#64748B] dark:text-[#A7AAA8]">Stored Units:</span>
                        <span className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{wh.items} items</span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] text-[#64748B] dark:text-[#A7AAA8]">
                          <span>Capacity Utilization</span>
                          <span className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{wh.capacity}</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#E2E8F0] dark:bg-[#2A3036] overflow-hidden">
                          <div
                            className="h-full bg-[#F97316] rounded-full"
                            style={{ width: wh.capacity }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Fast-Moving SKUs & Health Split */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                  {/* Fast Movers */}
                  <div className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036]">
                    <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#16A34A]" />
                      Highest Sales Velocity (Runout Risk)
                    </h4>
                    <div className="space-y-2.5">
                      {FAST_MOVING_SKUS.map((item) => (
                        <div
                          key={item.sku}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs"
                        >
                          <div>
                            <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{item.name}</div>
                            <div className="text-[10px] font-mono text-[#2563EB] dark:text-[#3B82F6] font-semibold">{item.sku} · {item.velocity}</div>
                          </div>
                          <div className="text-right">
                            <span
                              className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                                item.runoutRisk === 'High'
                                  ? 'bg-[#FEF2F2] dark:bg-[#DC2626]/10 text-[#B91C1C] dark:text-[#EF4444] border border-[#FECACA] dark:border-[#DC2626]/30'
                                  : 'bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#C2410C] dark:text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/30'
                              }`}
                            >
                              {item.daysLeft} days left
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stock Health */}
                  <div className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] mb-3 flex items-center gap-2">
                        <PackageCheck className="w-4 h-4 text-[#F97316]" />
                        Inventory Health Distribution
                      </h4>
                      <p className="text-xs text-[#475569] dark:text-[#A7AAA8] mb-4">
                        2,480 total tracked units categorized by safety threshold compliance.
                      </p>

                      <div className="space-y-3">
                        {STOCK_HEALTH_BREAKDOWN.map((health) => {
                          const barColor = health.label === 'Optimal'
                            ? 'bg-[#16A34A]'
                            : health.label === 'Low Stock'
                            ? 'bg-[#F97316]'
                            : health.label === 'Critical'
                            ? 'bg-[#DC2626]'
                            : 'bg-[#0F172A] dark:bg-slate-400';

                          return (
                            <div key={health.label} className="space-y-1">
                              <div className="flex justify-between text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                                <span>{health.label}</span>
                                <span className="text-[#2563EB] dark:text-[#3B82F6] font-mono">{health.count} SKUs ({health.percentage}%)</span>
                              </div>
                              <div className="h-2 rounded-full bg-[#E2E8F0] dark:bg-[#2A3036] overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${barColor}`}
                                  style={{ width: `${health.percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#2A3036] text-[11px] text-[#475569] dark:text-[#A7AAA8] flex items-center justify-between">
                      <span>Automated PO triggers active</span>
                      <span className="font-bold text-[#15803D] dark:text-[#22C55E]">99.4% Stock Health</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* INVENTORY TAB */}
            {activeTab === 'inventory' && (
              <motion.div
                key="tab-inventory"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-5 sm:p-7 md:p-8 space-y-5"
              >
                {/* Search & Category Filter Bar */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                  {/* Category Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          selectedCategory === cat
                            ? 'bg-[#0F172A] dark:bg-[#F97316] text-white'
                            : 'bg-[#F8FAFC] dark:bg-[#181D22] text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] border border-[#CBD5E1] dark:border-[#2A3036]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Search and Low Stock Toggle */}
                  <div className="flex items-center gap-2.5 w-full md:w-auto">
                    <div className="relative flex-1 md:w-60">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
                      <input
                        type="text"
                        placeholder="Search SKU or name..."
                        value={inventorySearch}
                        onChange={(e) => setInventorySearch(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8] focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                      />
                    </div>

                    <button
                      onClick={() => setOnlyLowStock(!onlyLowStock)}
                      type="button"
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 shrink-0 ${
                        onlyLowStock
                          ? 'bg-[#FFF7ED] dark:bg-[#F97316]/10 border-[#FED7AA] dark:border-[#F97316]/30 text-[#C2410C] dark:text-[#F97316]'
                          : 'bg-[#F8FAFC] dark:bg-[#181D22] border-[#CBD5E1] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8]'
                      }`}
                    >
                      <AlertTriangle className="w-3 h-3 text-[#F97316]" />
                      <span>Low Stock Only</span>
                    </button>
                  </div>
                </div>

                {/* Products Table */}
                <div className="border border-[#E2E8F0] dark:border-[#2A3036] rounded-2xl overflow-x-auto bg-white dark:bg-[#181D22]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8] font-bold bg-[#F8FAFC] dark:bg-[#12161A]">
                        <th className="py-3 px-4">Item Details</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Stock / Threshold</th>
                        <th className="py-3 px-4">Unit Price</th>
                        <th className="py-3 px-4">Location</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Quick Restock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#2A3036]">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#12161A] transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{p.name}</div>
                            <div className="text-[10px] font-mono text-[#2563EB] dark:text-[#3B82F6] font-semibold">{p.sku}</div>
                          </td>
                          <td className="py-3 px-4 text-[#475569] dark:text-[#A7AAA8]">{p.category}</td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{p.stock} units</div>
                            <div className="text-[10px] text-[#64748B] dark:text-[#A7AAA8]">Min: {p.minThreshold} | Safety: {p.safetyBuffer}</div>
                          </td>
                          <td className="py-3 px-4 font-bold text-[#0F172A] dark:text-[#F5F3EE] font-mono">
                            ₹{p.price.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-[#64748B] dark:text-[#A7AAA8] font-mono text-[11px]">{p.location}</td>
                          <td className="py-3 px-4">
                            {p.status === 'in_stock' && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#15803D] dark:text-[#22C55E] border border-[#BBF7D0] dark:border-[#16A34A]/30">
                                In Stock
                              </span>
                            )}
                            {p.status === 'low_stock' && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#C2410C] dark:text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/30">
                                Low Stock
                              </span>
                            )}
                            {p.status === 'critical' && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FEF2F2] dark:bg-[#DC2626]/10 text-[#B91C1C] dark:text-[#EF4444] border border-[#FECACA] dark:border-[#DC2626]/30">
                                Critical Alert
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => onQuickRestock(p)}
                              className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm transition-all"
                            >
                              Restock +
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <motion.div
                key="tab-orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-5 sm:p-7 md:p-8 space-y-6"
              >
                {/* Fulfillment Pipeline Banner */}
                <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036]">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                        Dispatch Flow Pipeline
                      </span>
                      <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                        Direct Stock Batch Allocation
                      </h4>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white dark:bg-[#12161A] text-[#0F172A] dark:text-[#F5F3EE] border border-[#CBD5E1] dark:border-[#2A3036]">
                      48 Orders queued today
                    </span>
                  </div>

                  {/* Flow Stages */}
                  <div className="grid grid-cols-5 gap-2 text-center text-xs">
                    {['Processing', 'Picked', 'Packed', 'Dispatched', 'Delivered'].map((step, idx) => (
                      <div
                        key={step}
                        className={`p-2 rounded-xl border transition-all ${
                          idx <= 3
                            ? 'bg-white dark:bg-[#12161A] border-[#F97316] text-[#F97316] font-bold shadow-xs'
                            : 'bg-[#F8FAFC] dark:bg-[#181D22] border-[#E2E8F0] dark:border-[#2A3036] text-[#64748B] dark:text-[#A7AAA8]'
                        }`}
                      >
                        <div className="text-[10px] text-[#64748B] dark:text-[#A7AAA8] mb-0.5 font-medium">Stage 0{idx + 1}</div>
                        <div className="truncate">{step}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Orders List */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                      Recent Outbound Orders
                    </h4>
                    <div className="flex items-center gap-1 overflow-x-auto pb-1">
                      {['all', 'processing', 'picked', 'packed', 'dispatched', 'delivered'].map((st) => (
                        <button
                          key={st}
                          onClick={() => setSelectedOrderStatus(st)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors ${
                            selectedOrderStatus === st
                              ? 'bg-[#0F172A] dark:bg-[#F97316] text-white'
                              : 'bg-white dark:bg-[#181D22] text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] border border-[#CBD5E1] dark:border-[#2A3036]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-[#E2E8F0] dark:divide-[#2A3036] border border-[#E2E8F0] dark:border-[#2A3036] rounded-2xl overflow-hidden bg-white dark:bg-[#181D22]">
                    {filteredOrders.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] dark:hover:bg-[#12161A] transition-colors"
                      >
                        <div className="flex items-start sm:items-center gap-3">
                          <div className="p-2 rounded-xl bg-[#EFF6FF] dark:bg-[#2563EB]/10 border border-[#BFDBFE] dark:border-[#2563EB]/30">
                            <PackageCheck className="w-4 h-4 text-[#2563EB]" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE]">
                                {order.orderNumber}
                              </span>
                              <span className="text-xs text-[#475569] dark:text-[#A7AAA8] font-semibold">· {order.customer}</span>
                            </div>
                            <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">
                              {order.itemsCount} SKUs packed · {order.timestamp}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4">
                          <span className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>
                          {getOrderStatusBadge(order.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ANALYTICS TAB */}
            {activeTab === 'analytics' && (
              <motion.div
                key="tab-analytics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-5 sm:p-7 md:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036]">
                    <span className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Inventory Turnover</span>
                    <div className="text-2xl font-black text-[#0F172A] dark:text-[#F5F3EE] mt-1">8.4x / year</div>
                    <span className="text-[11px] text-[#15803D] dark:text-[#22C55E] font-bold">+1.2x vs industry benchmark</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036]">
                    <span className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Stockout Risk Index</span>
                    <div className="text-2xl font-black text-[#16A34A] mt-1">0.6% Low</div>
                    <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Automated buffer protection</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036]">
                    <span className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Carrying Cost Savings</span>
                    <div className="text-2xl font-black text-[#F97316] mt-1">₹3.4L saved</div>
                    <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Eliminated dead SKU holding</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036]">
                  <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] mb-2">
                    How Predictive Analytics Prevents Capital Lockup
                  </h4>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A7AAA8] leading-relaxed">
                    StockFlow analyzes continuous historical sales velocity, supplier lead time variability, and seasonal demand factors. By alerting purchasing teams 14 days before safety thresholds are breached, businesses avoid both high-cost rush air-freight and unsold dead inventory.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
