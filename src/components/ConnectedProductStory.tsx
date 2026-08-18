import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion';
import {
  Boxes,
  AlertTriangle,
  BarChart3,
  ShoppingCart,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ConnectorLine } from './animations/ConnectorLine';
import { CountUpNumber } from './animations/CountUpNumber';
import type { ProductItem } from '../types';

interface ConnectedProductStoryProps {
  onQuickRestock: (product: ProductItem) => void;
  onExploreMore?: () => void;
}

export const ConnectedProductStory: React.FC<ConnectedProductStoryProps> = ({
  onQuickRestock
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  const sectionHeaderVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: 0.05
      }
    }
  };

  const sectionItemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    }
  };

  const steps = [
    {
      id: '01',
      tag: 'Real-Time Tracking',
      title: 'Track every single product across all hubs.',
      description: 'Centralize multi-warehouse counts into a single source of truth. Eliminate inventory drift, ghost SKUs, and manual spreadsheets.',
      targetLabel: 'Live Catalog Node',
      icon: Boxes,
      color: '#2563EB',
      highlightBadge: '2,480 Stored Units'
    },
    {
      id: '02',
      tag: 'Automated Detection',
      title: 'Catch stockout risks 14 days before they happen.',
      description: 'Safety buffers continuously monitor daily sales velocity. When an item breaches threshold, automated reorder recommendations generate instantly.',
      targetLabel: 'Safety Buffer Alert',
      icon: AlertTriangle,
      color: '#F97316',
      highlightBadge: '18 Items Under Threshold'
    },
    {
      id: '03',
      tag: 'Predictive Intelligence',
      title: 'Understand capital lockup & sales trajectories.',
      description: 'Visualize high-velocity items and identify dead stock past 45 days. Free up trapped operating capital to reinvest in bestsellers.',
      targetLabel: 'Velocity Forecasting',
      icon: BarChart3,
      color: '#16A34A',
      highlightBadge: '8.4x Annual Turnover'
    },
    {
      id: '04',
      tag: 'Dispatch Allocation',
      title: 'Streamline pick, pack & delivery pipelines.',
      description: 'Auto-allocate inventory to outbound customer orders with real-time tracking from warehouse dispatch to delivery receipt.',
      targetLabel: 'Dispatch Pipeline',
      icon: ShoppingCart,
      color: '#0F172A',
      highlightBadge: '48 Orders Dispatched Today'
    }
  ];

  const currentStory = steps[activeStep];

  return (
    <section id="connected-story" className="py-20 md:py-28 relative scroll-mt-20 bg-white dark:bg-[#0B0D0F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with viewport-triggered stagger */}
        <motion.div
          ref={headerRef}
          variants={sectionHeaderVariants}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="text-center max-w-3xl mx-auto mb-14 md:mb-16 space-y-4"
        >
          <motion.div variants={sectionItemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 text-xs font-bold text-[#F97316]">
            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Interactive Visual Journey</span>
          </motion.div>

          <motion.h2 variants={sectionItemVariants} className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE]">
            How StockFlow connects your entire business.
          </motion.h2>

          <motion.p variants={sectionItemVariants} className="text-base sm:text-lg text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto">
            Explore how real-time inventory detection automatically flows into purchasing protection and outbound order fulfillment.
          </motion.p>
        </motion.div>

        {/* Step Progression Bar / Indicator Pills with subtle floating animation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-10">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;

            return (
              <motion.button
                key={s.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveStep(idx)}
                className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-200 relative overflow-hidden flex items-start gap-3 ${
                  isSelected
                    ? 'bg-[#FFF7ED] dark:bg-[#181D22] border-[#F97316] ring-1 ring-[#F97316] shadow-sm'
                    : 'bg-[#F8FAFC] dark:bg-[#12161A] border-[#E2E8F0] dark:border-[#2A3036] hover:border-[#CBD5E1]'
                }`}
              >
                <div
                  className={`p-2 rounded-xl border shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#F97316] text-white border-[#F97316]'
                      : 'bg-white dark:bg-[#181D22] text-[#64748B] dark:text-[#A7AAA8] border-[#E2E8F0] dark:border-[#2A3036]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F97316]">
                    Phase {s.id}
                  </span>
                  <div className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">
                    {s.tag}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Main Connected Canvas: Left Story Explainer -> Animated Connector -> Right Live Interactive Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg">
          {/* Left Explainer Story Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`story-text-${currentStory.id}`}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#181D22] text-[#F97316] border border-[#FED7AA] dark:border-[#2A3036]">
                  <span>0{activeStep + 1} of 04 · {currentStory.tag}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F5F3EE] leading-tight">
                  {currentStory.title}
                </h3>

                <p className="text-sm sm:text-base text-[#475569] dark:text-[#A7AAA8] leading-relaxed">
                  {currentStory.description}
                </p>

                <div className="pt-2 flex items-center gap-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-white dark:bg-[#181D22] text-[#0F172A] dark:text-[#F5F3EE] border border-[#CBD5E1] dark:border-[#2A3036]">
                    Status: <strong className="text-[#16A34A]">{currentStory.highlightBadge}</strong>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Desktop Connector Line leading right */}
            <div className="hidden lg:block pt-2">
              <ConnectorLine
                color="#F97316"
                direction="horizontal"
                label={currentStory.targetLabel}
                isActive={true}
              />
            </div>

            {/* Mobile Vertical Connector Line */}
            <div className="block lg:hidden py-2 flex justify-center">
              <ConnectorLine
                color="#F97316"
                direction="vertical"
                label={currentStory.targetLabel}
                isActive={true}
              />
            </div>
          </div>

          {/* Right Live Interactive UI Node Column (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {/* STEP 01: CATALOG TRACKING */}
              {activeStep === 0 && (
                <motion.div
                  key="step-01-catalog"
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-md space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">Active Inventory Hub</span>
                      <h4 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Central Warehouse A (Synced)</h4>
                    </div>
                    <span className="text-xs font-bold text-[#15803D] dark:text-[#22C55E] bg-[#F0FDF4] dark:bg-[#16A34A]/10 px-2.5 py-1 rounded-md border border-[#BBF7D0] dark:border-[#16A34A]/30">
                      99.8% Sync Rate
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036]">
                      <span className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Tracked Units</span>
                      <div className="text-xl font-black text-[#0F172A] dark:text-[#F5F3EE] mt-0.5">
                        <CountUpNumber value={2480} formatIndian />
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036]">
                      <span className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Holding Valuation</span>
                      <div className="text-xl font-black text-[#2563EB] dark:text-[#3B82F6] mt-0.5">
                        ₹<CountUpNumber value={18.4} decimals={1} />L
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#EFF6FF] dark:bg-[#2563EB]/10 border border-[#BFDBFE] dark:border-[#2563EB]/30 text-xs text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-between">
                    <span>⚡ Real-time barcode & API feed active</span>
                    <span className="font-bold">4 Nodes Connected</span>
                  </div>
                </motion.div>
              )}

              {/* STEP 02: SAFETY BUFFER & RISK DETECTION */}
              {activeStep === 1 && (
                <motion.div
                  key="step-02-buffer"
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#181D22] border-2 border-[#F97316] shadow-xl space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316]">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Critical Threshold Alert</h4>
                        <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Estimated runout: <strong>4.2 Days</strong></p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#DC2626] bg-[#FEF2F2] dark:bg-[#DC2626]/10 px-2.5 py-1 rounded-md border border-[#FECACA] dark:border-[#DC2626]/30 animate-pulse">
                      Action Required
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FFF7ED] dark:bg-[#12161A] border border-[#FED7AA] dark:border-[#F97316]/30 text-xs space-y-2">
                    <div className="flex justify-between font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                      <span>Ergonomic Keyboard Pro (SKU: EKB-441)</span>
                      <span className="text-[#DC2626]">8 units left</span>
                    </div>
                    <div className="w-full bg-[#E2E8F0] dark:bg-[#2A3036] h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '22%' }}
                        className="bg-[#DC2626] h-full rounded-full"
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#64748B] dark:text-[#A7AAA8]">
                      <span>Min Threshold: 25 units</span>
                      <span className="font-semibold text-[#F97316]">Suggested PO: +50 units</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickRestock({
                      id: 'demo-restock',
                      sku: 'EKB-441',
                      name: 'Ergonomic Keyboard Pro',
                      category: 'Hardware',
                      stock: 8,
                      minThreshold: 25,
                      price: 3499,
                      safetyBuffer: 15,
                      location: 'Bin A-14',
                      velocity: '12 units/day',
                      lastRestocked: 'Today',
                      status: 'critical'
                    })}
                    className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <span>1-Click Automated PO Restock (+50 Units)</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </motion.div>
              )}

              {/* STEP 03: VELOCITY FORECASTING */}
              {activeStep === 2 && (
                <motion.div
                  key="step-03-velocity"
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-md space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">Capital Efficiency</span>
                      <h4 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">30-Day Velocity Trajectory</h4>
                    </div>
                    <span className="text-xs font-bold text-[#15803D] dark:text-[#22C55E] bg-[#F0FDF4] dark:bg-[#16A34A]/10 px-2.5 py-1 rounded-md border border-[#BBF7D0] dark:border-[#16A34A]/30">
                      +28% Free Cash
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036]">
                      <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Dead Stock</span>
                      <div className="font-bold text-[#16A34A] text-sm mt-0.5">-64%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036]">
                      <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Rush Freight</span>
                      <div className="font-bold text-[#16A34A] text-sm mt-0.5">-80%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036]">
                      <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Stockout Index</span>
                      <div className="font-bold text-[#2563EB] text-sm mt-0.5">0.6% Low</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs text-[#475569] dark:text-[#A7AAA8]">
                    💡 <strong>Smart Decision Principle:</strong> Automatically balances lead-time variance against historical consumption to protect cash liquidity.
                  </div>
                </motion.div>
              )}

              {/* STEP 04: DISPATCH PIPELINE */}
              {activeStep === 3 && (
                <motion.div
                  key="step-04-dispatch"
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-md space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Fulfillment Queue</span>
                      <h4 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Live Outbound Pipeline</h4>
                    </div>
                    <span className="text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-[#20262D] px-2.5 py-1 rounded-md border border-[#E2E8F0] dark:border-[#2A3036]">
                      48 Orders Active
                    </span>
                  </div>

                  {/* Horizontal Stage Timeline */}
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    {[
                      { name: 'Processing', count: 12, active: true },
                      { name: 'Picked', count: 18, active: true },
                      { name: 'Packed', count: 14, active: true },
                      { name: 'Dispatched', count: 4, active: false }
                    ].map((st) => (
                      <div
                        key={st.name}
                        className={`p-2.5 rounded-xl border ${
                          st.active
                            ? 'bg-[#F0FDF4] dark:bg-[#16A34A]/10 border-[#BBF7D0] dark:border-[#16A34A]/30 text-[#15803D] dark:text-[#22C55E]'
                            : 'bg-[#F8FAFC] dark:bg-[#12161A] border-[#E2E8F0] dark:border-[#2A3036] text-[#64748B] dark:text-[#A7AAA8]'
                        }`}
                      >
                        <div className="font-bold text-sm">{st.count}</div>
                        <div className="text-[10px] mt-0.5">{st.name}</div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs flex items-center justify-between">
                    <span className="text-[#64748B] dark:text-[#A7AAA8]">Average Fulfillment Velocity</span>
                    <span className="font-bold text-[#15803D] dark:text-[#22C55E]">18 mins / batch</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
