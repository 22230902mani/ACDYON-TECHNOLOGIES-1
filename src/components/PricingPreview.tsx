import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_TIERS } from '../data/stockFlowData';

interface PricingPreviewProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingPreview: React.FC<PricingPreviewProps> = ({ onSelectPlan }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-20 md:py-28 relative scroll-mt-20 bg-[#F8FAFC] dark:bg-[#0B0D0F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 text-xs font-bold text-[#F97316]"
          >
            <span>Honest & Predictable</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE]"
          >
            Transparent plans for every growth stage.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
            className="text-base sm:text-lg text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto"
          >
            Scale up seamlessly from a single store to multi-channel regional distribution hubs without hidden surcharges.
          </motion.p>

          {/* Billing Interval Switch */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.3 }}
            className="flex items-center justify-center gap-3 pt-4"
          >
            <span className={`text-sm font-semibold ${!isAnnual ? 'text-[#0F172A] dark:text-[#F5F3EE]' : 'text-[#64748B] dark:text-[#A7AAA8]'}`}>
              Monthly billing
            </span>
            <button
              type="button"
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Toggle annual billing"
              className="w-13 h-7 rounded-full bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] p-1 transition-colors relative flex items-center shadow-xs"
            >
              <div
                className={`w-5 h-5 rounded-full bg-[#F97316] transition-transform shadow-xs ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold flex items-center gap-1.5 ${isAnnual ? 'text-[#0F172A] dark:text-[#F5F3EE]' : 'text-[#64748B] dark:text-[#A7AAA8]'}`}>
              Annual billing
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#15803D] dark:text-[#22C55E] border border-[#BBF7D0] dark:border-[#16A34A]/30">
                Save 20%
              </span>
            </span>
          </motion.div>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
                className={`relative p-7 sm:p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                  tier.popular
                    ? 'bg-white dark:bg-[#181D22] border-2 border-[#F97316] shadow-xl lg:-translate-y-2'
                    : 'bg-white dark:bg-[#181D22] border-[#E2E8F0] dark:border-[#2A3036] hover:border-[#CBD5E1] dark:hover:border-[#F97316]/40 shadow-xs'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#F97316] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                      {tier.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A7AAA8] mb-6 min-h-[40px]">
                    {tier.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                    <span className="text-4xl sm:text-5xl font-black text-[#0F172A] dark:text-[#F5F3EE] tracking-tight">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#64748B] dark:text-[#A7AAA8] font-medium">/ month</span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE] uppercase tracking-wider">
                      Included Capabilities:
                    </div>
                    {tier.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569] dark:text-[#A7AAA8]">
                        <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={shouldReduceMotion ? {} : { y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onSelectPlan(tier.name)}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-sm'
                      : 'bg-[#F8FAFC] dark:bg-[#12161A] text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036]'
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
