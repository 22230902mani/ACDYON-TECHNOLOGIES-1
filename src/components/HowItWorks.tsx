import React, { useState, useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { CheckCircle2, UploadCloud, Radio, LineChart, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/stockFlowData';

export const HowItWorks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 30%']
  });

  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  const stepIcons = [UploadCloud, Radio, LineChart];

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="py-20 md:py-28 relative scroll-mt-20 bg-[#F8FAFC] dark:bg-[#0B0D0F] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 text-xs font-bold text-[#F97316]">
            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Seamless 3-Step Setup</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE]">
            Up and running in three simple steps.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto">
            From initial SKU import to automated purchase order generation without complex consultants or weeks of setup.
          </p>
        </div>

        {/* Connected Vertical Timeline (Desktop + Mobile) */}
        <div className="relative max-w-4xl mx-auto">
          {/* Continuous Vertical Timeline Line on Left (Desktop & Mobile) */}
          <div className="absolute left-6 sm:left-8 top-8 bottom-8 w-1 bg-[#E2E8F0] dark:bg-[#2A3036] rounded-full hidden sm:block">
            <motion.div
              style={{ scaleY: lineHeight }}
              className="w-full h-full bg-[#F97316] rounded-full origin-top"
            />
          </div>

          <div className="space-y-8 sm:space-y-12 sm:pl-20">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx] || Sparkles;
              const isSelected = activeStepIndex === idx;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : idx * 0.12 }}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#181D22] border-[#F97316] ring-1 ring-[#F97316] shadow-xl sm:translate-x-2'
                      : 'bg-white dark:bg-[#181D22] border-[#E2E8F0] dark:border-[#2A3036] hover:border-[#CBD5E1] shadow-xs'
                  }`}
                >
                  {/* Step Pin on the Timeline Line */}
                  <div className="hidden sm:flex absolute -left-[4.75rem] top-8 w-8 h-8 rounded-full bg-white dark:bg-[#181D22] border-2 border-[#F97316] items-center justify-center font-mono font-bold text-xs text-[#F97316] shadow-xs">
                    0{idx + 1}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 rounded-2xl border transition-colors ${
                          isSelected
                            ? 'bg-[#F97316] text-white border-[#F97316]'
                            : 'bg-[#F8FAFC] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border-[#E2E8F0] dark:border-[#2A3036]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F97316]">
                          Phase {step.step}
                        </span>
                        <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F8FAFC] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
                      Instant Setup
                    </span>
                  </div>

                  <p className="text-sm text-[#475569] dark:text-[#A7AAA8] leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Sub-points with Green Checkmarks */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E2E8F0] dark:border-[#2A3036] text-xs">
                    {step.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-[#0F172A] dark:text-[#F5F3EE] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
