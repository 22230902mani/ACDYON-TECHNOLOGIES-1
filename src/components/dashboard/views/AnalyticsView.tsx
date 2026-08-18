import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { CHART_DATA_SERIES, STOCK_HEALTH_BREAKDOWN, FAST_MOVING_SKUS } from '../../../data/stockFlowData';

export const AnalyticsView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [timeRange, setTimeRange] = useState<'7D' | '14D' | '30D'>('14D');
  const dataPoints = timeRange === '7D' ? CHART_DATA_SERIES.slice(-7) : CHART_DATA_SERIES;

  const width = 640;
  const height = 220;
  const maxSales = 160000;

  const pointsString = dataPoints
    .map((d, idx) => {
      const x = (idx / (dataPoints.length - 1)) * (width - 60) + 30;
      const y = height - (d.sales / maxSales) * (height - 50) - 25;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm"
      >
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              Analytics & Intelligence
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#1E293B] text-[#1D4ED8] dark:text-[#60A5FA] border border-[#BFDBFE] dark:border-[#334155]">
              ● Predictive Forecasting Active
            </span>
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
            Analyze sales velocity, turnover cycle, and stock holding efficiency.
          </p>
        </div>

        {/* Range Toggle */}
        <div className="flex items-center p-1 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs font-semibold">
          {(['7D', '14D', '30D'] as const).map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded transition-colors ${
                timeRange === range
                  ? 'bg-white dark:bg-[#181D22] text-[#0F172A] dark:text-[#F5F3EE] shadow-xs font-bold border border-[#E2E8F0] dark:border-[#2A3036]'
                  : 'text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart (2 cols) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="lg:col-span-2 p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Sales & Order Velocity</h3>
              <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Daily revenue trajectory plotted against replenishment cycles</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#16A34A] dark:text-[#4ADE80] font-bold bg-[#F0FDF4] dark:bg-[#064E3B]/40 px-2 py-0.5 rounded border border-[#BBF7D0] dark:border-[#065F46]">
              <TrendingUp className="w-4 h-4" />
              <span>+18.4% Growth</span>
            </div>
          </div>

          <div className="w-full relative h-[240px] pt-4">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Solid horizontal grid lines */}
              <line x1="30" y1="30" x2={width - 30} y2="30" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="3 3" />
              <line x1="30" y1="90" x2={width - 30} y2="90" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="3 3" />
              <line x1="30" y1="150" x2={width - 30} y2="150" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="3 3" />

              {/* Solid Orange Chart Line with Animated Drawing */}
              <motion.polyline
                fill="none"
                stroke="#F97316"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pointsString}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: 'easeOut' }}
              />

              {dataPoints.map((d, idx) => {
                const x = (idx / (dataPoints.length - 1)) * (width - 60) + 30;
                const y = height - (d.sales / maxSales) * (height - 50) - 25;

                return (
                  <g key={idx}>
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={4}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: shouldReduceMotion ? 0 : 0.3 + idx * 0.04 }}
                      className="fill-white dark:fill-[#181D22] stroke-[#F97316]"
                      strokeWidth="2.5"
                    />
                    <text
                      x={x}
                      y={height}
                      textAnchor="middle"
                      className="text-[10px] fill-[#64748B] dark:fill-[#A7AAA8] font-mono font-medium"
                    >
                      {d.date}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#2A3036] flex items-center justify-between text-xs text-[#64748B] dark:text-[#A7AAA8]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]"></span>
              <span className="font-medium text-[#0F172A] dark:text-[#F5F3EE]">Sales Revenue (Solid Orange)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]"></span>
              <span className="font-medium text-[#0F172A] dark:text-[#F5F3EE]">Healthy Range (Solid Green)</span>
            </div>
          </div>
        </motion.div>

        {/* Stock Health (1 col) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4"
        >
          <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Inventory Health</h3>

          <div className="space-y-3">
            {STOCK_HEALTH_BREAKDOWN.map((item) => {
              const barColor = item.label === 'Optimal'
                ? 'bg-[#16A34A]'
                : item.label === 'Low Stock'
                ? 'bg-[#F97316]'
                : item.label === 'Critical'
                ? 'bg-[#DC2626]'
                : 'bg-[#0F172A] dark:bg-[#334155]';

              return (
                <div key={item.label} className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                    <span>{item.label}</span>
                    <span className="font-mono text-[#2563EB] dark:text-[#60A5FA]">{item.percentage}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E2E8F0] dark:bg-[#20262D] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full rounded-full ${barColor}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-lg bg-[#F0FDF4] dark:bg-[#064E3B]/30 border border-[#BBF7D0] dark:border-[#065F46] space-y-1.5 text-xs">
            <span className="text-[#15803D] dark:text-[#4ADE80] font-bold uppercase tracking-wider text-[10px]">
              Turnover Efficiency
            </span>
            <div className="text-2xl font-black text-[#0F172A] dark:text-[#F5F3EE]">8.4x / year</div>
            <p className="text-[11px] text-[#15803D] dark:text-[#4ADE80] font-semibold">
              +1.2x vs industry benchmark
            </p>
          </div>
        </motion.div>
      </div>

      {/* Fast Movers Table */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4"
      >
        <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Top Velocity SKUs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {FAST_MOVING_SKUS.map((item, idx) => (
            <motion.div
              key={item.sku}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: shouldReduceMotion ? 0 : 0.2 + idx * 0.05 }}
              whileHover={{ y: -2 }}
              className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-2 text-xs"
            >
              <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">{item.name}</div>
              <div className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] font-semibold">{item.sku}</div>
              <div className="flex items-center justify-between pt-1 border-t border-[#E2E8F0] dark:border-[#2A3036]">
                <span className="text-[#64748B] dark:text-[#A7AAA8]">{item.velocity}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    item.runoutRisk === 'High'
                      ? 'bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]'
                      : 'bg-[#F0FDF4] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#BBF7D0] dark:border-[#065F46]'
                  }`}
                >
                  {item.daysLeft} days left
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
