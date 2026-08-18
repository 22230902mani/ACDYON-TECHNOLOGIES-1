import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Search,
  AlertTriangle,
  Boxes,
  Truck,
  IndianRupee,
  Activity,
  Plus,
  ChevronDown
} from 'lucide-react';
import { HERO_METRICS, INITIAL_PRODUCTS, RECENT_ACTIVITIES } from '../data/stockFlowData';
import { CountUpNumber } from './animations/CountUpNumber';
import type { ProductItem } from '../types';

interface HeroDashboardPreviewProps {
  onQuickRestock: (product: ProductItem) => void;
}

export const HeroDashboardPreview: React.FC<HeroDashboardPreviewProps> = ({ onQuickRestock }) => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedWarehouse, setSelectedWarehouse] = useState('All Warehouses (3)');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [tableSearch, setTableSearch] = useState('');

  const chartPoints = [
    { day: 'Mon', value: 42, label: '₹42,000' },
    { day: 'Tue', value: 68, label: '₹68,000' },
    { day: 'Wed', value: 55, label: '₹55,000' },
    { day: 'Thu', value: 89, label: '₹89,000' },
    { day: 'Fri', value: 112, label: '₹1,12,000' },
    { day: 'Sat', value: 94, label: '₹94,000' },
    { day: 'Sun', value: 125, label: '₹1,25,000' }
  ];

  // SVG Chart path calculation
  const chartHeight = 140;
  const chartWidth = 560;
  const maxVal = 140;
  const pointsString = chartPoints
    .map((p, idx) => {
      const x = (idx / (chartPoints.length - 1)) * (chartWidth - 40) + 20;
      const y = chartHeight - (p.value / maxVal) * (chartHeight - 30) - 15;
      return `${x},${y}`;
    })
    .join(' ');

  const filteredProducts = INITIAL_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(tableSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(tableSearch.toLowerCase())
  ).slice(0, 4);

  const getStatusBadge = (status: ProductItem['status']) => {
    switch (status) {
      case 'in_stock':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#15803D] dark:text-[#22C55E] border border-[#BBF7D0] dark:border-[#16A34A]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]"></span>
            In Stock
          </span>
        );
      case 'low_stock':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#C2410C] dark:text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]"></span>
            Low Stock
          </span>
        );
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FEF2F2] dark:bg-[#DC2626]/10 text-[#B91C1C] dark:text-[#EF4444] border border-[#FECACA] dark:border-[#DC2626]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]"></span>
            Critical
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F1F5F9] dark:bg-[#20262D] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
            Reordered
          </span>
        );
    }
  };

  const getMetricIcon = (name: string) => {
    switch (name) {
      case 'Boxes':
        return (
          <div className="p-1.5 rounded-lg bg-[#EFF6FF] dark:bg-[#2563EB]/10 text-[#2563EB] border border-[#BFDBFE] dark:border-[#2563EB]/30">
            <Boxes className="w-4 h-4" />
          </div>
        );
      case 'IndianRupee':
        return (
          <div className="p-1.5 rounded-lg bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#16A34A] border border-[#BBF7D0] dark:border-[#16A34A]/30">
            <IndianRupee className="w-4 h-4" />
          </div>
        );
      case 'AlertTriangle':
        return (
          <div className="p-1.5 rounded-lg bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/30">
            <AlertTriangle className="w-4 h-4" />
          </div>
        );
      default:
        return (
          <div className="p-1.5 rounded-lg bg-[#F1F5F9] dark:bg-[#20262D] text-[#0F172A] dark:text-[#F5F3EE] border border-[#E2E8F0] dark:border-[#2A3036]">
            <Truck className="w-4 h-4" />
          </div>
        );
    }
  };

  const renderMetricValue = (metric: typeof HERO_METRICS[0]) => {
    switch (metric.id) {
      case 'total-skus':
        return <CountUpNumber value={2480} formatIndian duration={1.5} />;
      case 'inventory-value':
        return <span>₹<CountUpNumber value={18.4} decimals={1} duration={1.5} />L</span>;
      case 'low-stock':
        return <CountUpNumber value={18} duration={1.2} suffix=" Items" />;
      case 'pending-orders':
        return <CountUpNumber value={142} duration={1.4} />;
      default:
        return <span>{metric.value}</span>;
    }
  };

  return (
    <div className="relative mx-auto w-full">
      {/* Main Solid Dashboard Shell */}
      <div className="relative rounded-2xl md:rounded-3xl border border-[#E2E8F0] dark:border-[#2A3036] bg-white dark:bg-[#12161A] shadow-2xl overflow-hidden transition-all duration-300">
        {/* Top Demo Header Bar */}
        <div className="px-4 md:px-6 py-3.5 border-b border-[#E2E8F0] dark:border-[#2A3036] bg-[#F8FAFC] dark:bg-[#0B0D0F] flex flex-wrap items-center justify-between gap-3">
          {/* Left Window Dots & Workspace Title */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#DC2626]"></span>
              <span className="w-3 h-3 rounded-full bg-[#D97706]"></span>
              <span className="w-3 h-3 rounded-full bg-[#16A34A]"></span>
            </div>
            <div className="h-4 w-[1px] bg-[#E2E8F0] dark:bg-[#2A3036] hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-[#F5F3EE]">
                StockFlow Workspace Preview
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#3B82F6] font-bold border border-[#BFDBFE] dark:border-[#2563EB]/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse"></span>
                Live Demo Data
              </span>
            </div>
          </div>

          {/* Right Controls: Warehouse Selector & Status */}
          <div className="flex items-center gap-2.5 ml-auto">
            <div className="relative hidden md:block">
              <select
                aria-label="Filter by warehouse"
                value={selectedWarehouse}
                onChange={(e) => setSelectedWarehouse(e.target.value)}
                className="appearance-none text-xs font-semibold pl-3 pr-8 py-1.5 rounded-lg bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] cursor-pointer shadow-xs"
              >
                <option>All Warehouses (3)</option>
                <option>Warehouse A (Central)</option>
                <option>Warehouse B (North)</option>
                <option>Warehouse C (Express)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8] pointer-events-none" />
            </div>

            <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] font-semibold flex items-center gap-1.5 bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] px-2.5 py-1 rounded-md">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
              <span className="hidden sm:inline">Synced 2s ago</span>
              <span className="sm:hidden">Live</span>
            </div>
          </div>
        </div>

        {/* Dashboard Content Body */}
        <div className="p-3.5 sm:p-5 md:p-6 space-y-5 sm:space-y-6 bg-[#F8FAFC] dark:bg-[#0B0D0F]">
          {/* KPI Metrics Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {HERO_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xs space-y-1.5 sm:space-y-2 select-none"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#A7AAA8] truncate">
                    {metric.label}
                  </span>
                  {getMetricIcon(metric.iconName)}
                </div>

                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <span className="text-lg sm:text-xl md:text-2xl font-black tracking-tight text-[#0F172A] dark:text-[#F5F3EE]">
                    {renderMetricValue(metric)}
                  </span>
                  <span
                    className={`text-[11px] sm:text-xs font-bold flex items-center ${
                      metric.trend === 'up'
                        ? 'text-[#16A34A]'
                        : 'text-[#F97316]'
                    }`}
                  >
                    {metric.change}
                  </span>
                </div>

                <p className="text-[10px] sm:text-[11px] text-[#64748B] dark:text-[#A7AAA8] truncate">
                  {metric.subtext}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Middle Section: Sales & Stock Trend Chart + Realtime Activity Stream */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Sales Chart (2 cols on desktop) */}
            <div className="lg:col-span-2 p-4 sm:p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xs flex flex-col justify-between space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#F97316]" />
                    Weekly Sales & Velocity Trend
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
                    Product outtake vs automated inventory reorder replenishment
                  </p>
                </div>
                <span className="text-xs font-bold text-[#15803D] dark:text-[#22C55E] bg-[#F0FDF4] dark:bg-[#16A34A]/10 px-2.5 py-1 rounded-md border border-[#BBF7D0] dark:border-[#16A34A]/30 w-fit">
                  +19.8% vs last week
                </span>
              </div>

              {/* Responsive Animated SVG Chart */}
              <div className="w-full relative h-[150px] sm:h-[160px] md:h-[180px] pt-2">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Horizontal Guideline lines */}
                  <line x1="20" y1="20" x2={chartWidth - 20} y2="20" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="3 3" />
                  <line x1="20" y1="70" x2={chartWidth - 20} y2="70" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="3 3" />
                  <line x1="20" y1="120" x2={chartWidth - 20} y2="120" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="3 3" />

                  {/* Progressive Solid Orange Stroke Line Drawing */}
                  <motion.polyline
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={pointsString}
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: 'easeOut' }}
                  />

                  {/* Interactive Nodes */}
                  {chartPoints.map((p, idx) => {
                    const x = (idx / (chartPoints.length - 1)) * (chartWidth - 40) + 20;
                    const y = chartHeight - (p.value / maxVal) * (chartHeight - 30) - 15;
                    const isHovered = hoveredPoint === idx;

                    return (
                      <g key={p.day} className="cursor-pointer">
                        <motion.circle
                          cx={x}
                          cy={y}
                          r={isHovered ? 6 : 4}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: shouldReduceMotion ? 0 : 0.3 + idx * 0.1, duration: 0.3 }}
                          className="fill-white dark:fill-[#181D22] stroke-[#F97316] transition-all duration-150"
                          strokeWidth="2.5"
                          onMouseEnter={() => setHoveredPoint(idx)}
                          onTouchStart={() => setHoveredPoint(idx)}
                          onMouseLeave={() => setHoveredPoint(null)}
                        />
                        <text
                          x={x}
                          y={chartHeight}
                          textAnchor="middle"
                          className="text-[10px] fill-[#64748B] dark:fill-[#A7AAA8] font-mono font-medium"
                        >
                          {p.day}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Floating Tooltip if Hovered */}
                {hoveredPoint !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute z-10 px-2.5 py-1 text-xs font-bold rounded-lg bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full"
                    style={{
                      left: `${(hoveredPoint / (chartPoints.length - 1)) * 88 + 6}%`,
                      top: '15%'
                    }}
                  >
                    {chartPoints[hoveredPoint].day}: {chartPoints[hoveredPoint].label}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Live Inventory Activity Feed */}
            <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  Real-time Activity
                </h3>
                <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Auto-logging</span>
              </div>

              <div className="space-y-2.5">
                {RECENT_ACTIVITIES.slice(0, 3).map((act, aIdx) => (
                  <motion.div
                    key={act.id}
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : aIdx * 0.1 }}
                    className="p-2.5 sm:p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">
                        {act.title}
                      </span>
                      <span className="text-[10px] text-[#64748B] dark:text-[#A7AAA8] shrink-0">{act.time}</span>
                    </div>
                    <p className="text-[11px] text-[#475569] dark:text-[#A7AAA8] line-clamp-1">
                      {act.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section: Live Product Stock Table */}
          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xs space-y-4">
            {/* Table Header & Search Filter */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  Product Inventory Snapshot
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
                  Track batch counts, velocity, and trigger restock orders
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
                  <input
                    type="text"
                    placeholder="Filter by SKU or name..."
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8] focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                  />
                </div>
              </div>
            </div>

            {/* Responsive Table Layout */}
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-left text-xs min-w-[500px] sm:min-w-full">
                <thead>
                  <tr className="border-b border-[#E2E8F0] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8] font-bold pb-2 bg-[#F8FAFC] dark:bg-[#12161A]">
                    <th className="py-2.5 px-3 font-bold">SKU & Item</th>
                    <th className="py-2.5 px-3 font-bold hidden sm:table-cell">Category</th>
                    <th className="py-2.5 px-3 font-bold">Stock / Buffer</th>
                    <th className="py-2.5 px-3 font-bold hidden md:table-cell">Velocity</th>
                    <th className="py-2.5 px-3 font-bold">Status</th>
                    <th className="py-2.5 px-3 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#2A3036]">
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-[#F8FAFC] dark:hover:bg-[#12161A] transition-colors"
                    >
                      <td className="py-3 px-3">
                        <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate max-w-[140px] sm:max-w-[200px]">
                          {product.name}
                        </div>
                        <div className="text-[10px] font-mono text-[#2563EB] dark:text-[#3B82F6] font-semibold">
                          {product.sku} · {product.location}
                        </div>
                      </td>

                      <td className="py-3 px-3 hidden sm:table-cell text-[#475569] dark:text-[#A7AAA8]">
                        {product.category}
                      </td>

                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                            {product.stock}
                          </span>
                          <span className="text-[10px] text-[#64748B] dark:text-[#A7AAA8]">
                            / min {product.minThreshold}
                          </span>
                        </div>
                        <div className="w-20 sm:w-24 bg-[#E2E8F0] dark:bg-[#2A3036] h-1.5 rounded-full overflow-hidden mt-1">
                          <div
                            className={`h-full rounded-full ${
                              product.stock <= product.minThreshold
                                ? 'bg-[#F97316]'
                                : 'bg-[#16A34A]'
                            }`}
                            style={{
                              width: `${Math.min(100, (product.stock / (product.minThreshold * 2.5)) * 100)}%`
                            }}
                          />
                        </div>
                      </td>

                      <td className="py-3 px-3 hidden md:table-cell text-[#64748B] dark:text-[#A7AAA8] font-mono">
                        {product.velocity}
                      </td>

                      <td className="py-3 px-3">
                        {getStatusBadge(product.status)}
                      </td>

                      <td className="py-3 px-3 text-right">
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          type="button"
                          onClick={() => onQuickRestock(product)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-[#F97316] bg-[#FFF7ED] dark:bg-[#F97316]/10 hover:bg-[#F97316] hover:text-white border border-[#FED7AA] dark:border-[#F97316]/20 transition-all shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Restock</span>
                        </motion.button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
