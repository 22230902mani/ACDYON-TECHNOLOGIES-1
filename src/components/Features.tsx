import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Boxes,
  BellRing,
  ArrowLeftRight,
  ScanBarcode,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  RotateCw,
  ArrowRight,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { FEATURES_DATA } from '../data/stockFlowData';
import { FlipCard } from './animations/FlipCard';

export const Features: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll Parallax Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Alternating vertical parallax movement for cards when scrolling up/down
  const parallaxUp = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : 35, shouldReduceMotion ? 0 : -35]);
  const parallaxDown = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : -35, shouldReduceMotion ? 0 : 35]);

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Boxes':
        return (
          <div className="p-3 rounded-xl bg-[#EFF6FF] dark:bg-[#2563EB]/10 border border-[#BFDBFE] dark:border-[#2563EB]/30 text-[#2563EB]">
            <Boxes className="w-5 h-5" />
          </div>
        );
      case 'BellRing':
        return (
          <div className="p-3 rounded-xl bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/30 text-[#F97316]">
            <BellRing className="w-5 h-5" />
          </div>
        );
      case 'ArrowLeftRight':
        return (
          <div className="p-3 rounded-xl bg-[#F1F5F9] dark:bg-[#20262D] border border-[#E2E8F0] dark:border-[#2A3036] text-[#0F172A] dark:text-[#F5F3EE]">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
        );
      case 'ScanBarcode':
        return (
          <div className="p-3 rounded-xl bg-[#F0FDF4] dark:bg-[#16A34A]/10 border border-[#BBF7D0] dark:border-[#16A34A]/30 text-[#16A34A]">
            <ScanBarcode className="w-5 h-5" />
          </div>
        );
      case 'TrendingUp':
        return (
          <div className="p-3 rounded-xl bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/30 text-[#F97316]">
            <TrendingUp className="w-5 h-5" />
          </div>
        );
      case 'ShieldCheck':
        return (
          <div className="p-3 rounded-xl bg-[#F0FDF4] dark:bg-[#16A34A]/10 border border-[#BBF7D0] dark:border-[#16A34A]/30 text-[#16A34A]">
            <ShieldCheck className="w-5 h-5" />
          </div>
        );
      default:
        return (
          <div className="p-3 rounded-xl bg-[#EFF6FF] dark:bg-[#2563EB]/10 border border-[#BFDBFE] dark:border-[#2563EB]/30 text-[#2563EB]">
            <Sparkles className="w-5 h-5" />
          </div>
        );
    }
  };

  const getFeatureBackDetails = (featureId: string) => {
    switch (featureId) {
      case 'realtime-tracking':
        return {
          subtitle: 'Multi-Location Sync Engine',
          specs: ['Sub-second latency sync', 'Zero data collision locks', 'Offline cache replication'],
          actionText: 'Explore Sync Architecture'
        };
      case 'automated-reorder':
        return {
          subtitle: 'Predictive Stock Protection',
          specs: ['14-day advance alert window', 'Automated vendor PO routing', 'Historical lead-time variance'],
          actionText: 'Test Alert Simulation'
        };
      case 'sales-procurement':
        return {
          subtitle: 'Fulfillment Acceleration',
          specs: ['Direct batch barcode reserve', 'One-scan pick & dispatch', 'Courier API auto-labeling'],
          actionText: 'Inspect Dispatch Flow'
        };
      case 'barcode-support':
        return {
          subtitle: 'Mobile Vision Scanning',
          specs: ['1D & 2D QR scanner support', 'Smartphone camera ready', 'Instant bin audit check'],
          actionText: 'Simulate Barcode Audit'
        };
      case 'predictive-analytics':
        return {
          subtitle: 'Demand Velocity Engine',
          specs: ['Seasonal surge forecasting', 'Dead stock elimination', 'Free operating cash unlock'],
          actionText: 'View Velocity Model'
        };
      case 'role-based-access':
        return {
          subtitle: 'Enterprise Permission Tier',
          specs: ['Custom role permission matrix', 'Audit trail logs per action', 'Granular price mask controls'],
          actionText: 'Review Security Controls'
        };
      default:
        return {
          subtitle: 'Platform Core Module',
          specs: ['Enterprise cloud redundancy', 'Continuous data encryption', '99.99% uptime guarantee'],
          actionText: 'Discover Capabilities'
        };
    }
  };

  return (
    <section
      id="features"
      ref={containerRef}
      className="py-20 md:py-28 relative scroll-mt-20 bg-white dark:bg-[#0B0D0F] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, staggerChildren: shouldReduceMotion ? 0 : 0.1 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 text-xs font-bold text-[#F97316]"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Interactive 3D Feature Boxes · Hover to Reverse</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE]"
          >
            Everything your inventory needs.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
            className="text-base sm:text-lg text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto"
          >
            Boxes move dynamically with your scroll direction. Hover over any box to swap and reveal deep technical details.
          </motion.p>
        </motion.div>

        {/* Features Grid (6 3D Flip Cards with Scroll Parallax) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURES_DATA.map((feature, idx) => {
            const parallax = idx % 2 === 0 ? parallaxUp : parallaxDown;
            const backInfo = getFeatureBackDetails(feature.id);

            {/* FRONT FACE */}
            const frontFace = (
              <div className="h-full p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] hover:border-[#F97316]/50 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between cursor-pointer">
                <div>
                  {/* Top Row: Icon + Category Tag + Flip Indicator */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      {getFeatureIcon(feature.icon)}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F8FAFC] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
                        {feature.tag}
                      </span>
                      <span className="p-1 rounded-full text-[#64748B] dark:text-[#A7AAA8] bg-[#F1F5F9] dark:bg-[#20262D] text-[10px]" title="Hover to flip">
                        <RotateCw className="w-3 h-3 text-[#F97316]" />
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-[#A7AAA8] leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Feature Metric Pill */}
                <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#2A3036] flex items-center justify-between text-xs">
                  <span className="text-[#64748B] dark:text-[#A7AAA8] font-medium">{feature.highlightLabel}</span>
                  <span className="font-bold text-[#F97316] flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" />
                    {feature.highlightMetric}
                  </span>
                </div>
              </div>
            );

            {/* BACK / REVERSE FACE (SWAPPED BOX) */}
            const backFace = (
              <div className="h-full p-6 sm:p-7 rounded-3xl bg-[#0F172A] dark:bg-[#12161A] border-2 border-[#F97316] text-white shadow-2xl flex flex-col justify-between cursor-pointer">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F97316]">
                      {backInfo.subtitle}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#F97316]/20 text-[#F97316] font-bold border border-[#F97316]/40 flex items-center gap-1">
                      <RotateCw className="w-3 h-3" />
                      Swapped
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-3">
                    Deep Feature Execution
                  </h4>

                  <div className="space-y-2 text-xs text-[#CBD5E1]">
                    {backInfo.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700/80 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F97316]">{backInfo.actionText}</span>
                  <ArrowRight className="w-4 h-4 text-[#F97316]" />
                </div>
              </div>
            );

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
              >
                <FlipCard
                  front={frontFace}
                  back={backFace}
                  parallaxY={parallax}
                  className="h-[320px]"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
