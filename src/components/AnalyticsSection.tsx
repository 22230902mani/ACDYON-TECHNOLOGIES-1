import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { CHART_DATA_SERIES } from '../data/stockFlowData';
import { CountUpNumber } from './animations/CountUpNumber';

export const AnalyticsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [timeRange, setTimeRange] = useState<'7D' | '14D' | '30D'>('14D');
  const [activeDataIndex, setActiveDataIndex] = useState<number | null>(CHART_DATA_SERIES.length - 1);

  // Filter series based on range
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

  const currentPoint = activeDataIndex !== null && activeDataIndex < dataPoints.length
    ? dataPoints[activeDataIndex]
    : dataPoints[dataPoints.length - 1];

  return (
    <section id="analytics" className="py-20 md:py-28 relative scroll-mt-20 bg-white dark:bg-[#0B0D0F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 text-xs font-bold text-[#F97316]">
            <Activity className="w-3.5 h-3.5" />
            <span>Deep Stock Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE]">
            Actionable stock intelligence, zero guesswork.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto">
            Eliminate dead stock, prevent stockouts during demand spikes, and unlock trapped operating capital.
          </p>
        </motion.div>

        {/* Analytics Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart Container (2 cols) */}
          <div className="lg:col-span-2 p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm flex flex-col justify-between">
            <div>
              {/* Header with Time Selector */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                      Revenue vs Stock Burn
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F1F5F9] dark:bg-[#12161A] text-[#64748B] dark:text-[#A7AAA8] font-mono border border-[#E2E8F0] dark:border-[#2A3036]">
                      Preview Dataset
                    </span>
                  </div>
                  <div className="text-2xl font-black text-[#0F172A] dark:text-[#F5F3EE] mt-0.5">
                    ₹<CountUpNumber value={currentPoint.sales} formatIndian duration={1.2} />{' '}
                    <span className="text-xs font-bold text-[#16A34A] font-sans">
                      ({currentPoint.orders} Orders on {currentPoint.date})
                    </span>
                  </div>
                </div>

                {/* Range Toggle */}
                <div className="flex items-center p-1 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs font-semibold">
                  {(['7D', '14D', '30D'] as const).map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => {
                        setTimeRange(range);
                        setActiveDataIndex(null);
                      }}
                      className={`px-3 py-1 rounded-lg transition-colors ${
                        timeRange === range
                          ? 'bg-white dark:bg-[#20262D] text-[#0F172A] dark:text-[#F5F3EE] shadow-xs border border-[#E2E8F0] dark:border-[#2A3036] font-bold'
                          : 'text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart SVG with progressive stroke drawing */}
              <div className="w-full relative h-[220px] sm:h-[260px] pt-4">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Horizontal Guideline lines */}
                  <line x1="30" y1="30" x2={width - 30} y2="30" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="4 4" />
                  <line x1="30" y1="90" x2={width - 30} y2="90" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="4 4" />
                  <line x1="30" y1="150" x2={width - 30} y2="150" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#2A3036]" strokeDasharray="4 4" />

                  {/* Animated Line Stroke */}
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
                    transition={{ duration: shouldReduceMotion ? 0 : 1.4, ease: 'easeOut' }}
                  />

                  {/* Data Points */}
                  {dataPoints.map((d, idx) => {
                    const x = (idx / (dataPoints.length - 1)) * (width - 60) + 30;
                    const y = height - (d.sales / maxSales) * (height - 50) - 25;
                    const isSelected = activeDataIndex === idx;

                    return (
                      <g key={idx} className="cursor-pointer">
                        <motion.circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 7 : 4}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: shouldReduceMotion ? 0 : 0.4 + idx * 0.05, duration: 0.25 }}
                          className={`stroke-[#F97316] transition-all ${
                            isSelected ? 'fill-[#F97316] stroke-white' : 'fill-white dark:fill-[#181D22]'
                          }`}
                          strokeWidth="2.5"
                          onMouseEnter={() => setActiveDataIndex(idx)}
                        />
                        <text
                          x={x}
                          y={height}
                          textAnchor="middle"
                          className="text-[10px] fill-[#64748B] dark:fill-[#A7AAA8] font-medium font-mono"
                        >
                          {d.date}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Bottom Chart Footer Notes */}
            <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#2A3036] flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#A7AAA8]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]"></span>
                <span className="font-semibold text-[#0F172A] dark:text-[#F5F3EE]">Sales Revenue Trajectory (Solid Orange)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]"></span>
                <span className="font-semibold text-[#0F172A] dark:text-[#F5F3EE]">Active Safety Buffer Met (Solid Green)</span>
              </div>
            </div>
          </div>

          {/* Side KPI & Decision Impact Card (1 col) */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE] mb-2">
                Strategic Impact
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mb-6">
                How automated stock analysis directly protects bottom line margins.
              </p>

              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ x: 2 }}
                  className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                    <span>Dead Stock Mitigation</span>
                    <span className="text-[#16A34A]">-64% Reduction</span>
                  </div>
                  <p className="text-[#64748B] dark:text-[#A7AAA8]">
                    Flag slow velocity SKUs past 45 days of zero movement.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.1 }}
                  whileHover={{ x: 2 }}
                  className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                    <span>Emergency Air-Freight</span>
                    <span className="text-[#16A34A]">-80% Avoidance</span>
                  </div>
                  <p className="text-[#64748B] dark:text-[#A7AAA8]">
                    Lead-time predictive reordering eliminates rush transport costs.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.2 }}
                  whileHover={{ x: 2 }}
                  className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                    <span>Working Capital Efficiency</span>
                    <span className="text-[#F97316]">+28% Free Cash</span>
                  </div>
                  <p className="text-[#64748B] dark:text-[#A7AAA8]">
                    Reinvest freed-up capital into fast-moving high margin products.
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/30 text-xs text-[#0F172A] dark:text-[#F5F3EE]">
              💡 <strong>Smart Decision Principle:</strong> StockFlow automatically recommends PO sizes based on your average 30-day run rate and supplier fulfillment windows.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
