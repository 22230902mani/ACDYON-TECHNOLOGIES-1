import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck, CheckCircle2, Zap, Play } from 'lucide-react';
import { HeroDashboardPreview } from './HeroDashboardPreview';
import { TextReveal } from './animations/TextReveal';
import type { ProductItem } from '../types';

interface HeroProps {
  onStartManaging: () => void;
  onQuickRestock: (product: ProductItem) => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartManaging, onQuickRestock }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Smooth scroll-driven transformations
  const headingScale = useTransform(scrollYProgress, [0, 0.6], [1, shouldReduceMotion ? 1 : 0.94]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.6], [1, shouldReduceMotion ? 1 : 0.35]);
  const headingY = useTransform(scrollYProgress, [0, 0.6], [0, shouldReduceMotion ? 0 : -25]);

  const dashboardScale = useTransform(scrollYProgress, [0, 0.5], [shouldReduceMotion ? 1 : 0.95, 1]);
  const dashboardY = useTransform(scrollYProgress, [0, 0.5], [shouldReduceMotion ? 0 : 20, 0]);

  const scrollToDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    const demoElement = document.getElementById('connected-story');
    if (demoElement) {
      const navOffset = 80;
      const elementPosition = demoElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#F8FAFC] dark:bg-[#0B0D0F] transition-colors duration-200"
    >
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Hero Header with Scroll Transform */}
        <motion.div
          style={{
            scale: headingScale,
            opacity: headingOpacity,
            y: headingY
          }}
          className="text-center max-w-4xl mx-auto space-y-6 md:space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xs text-xs font-semibold text-[#F97316]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F97316]"></span>
              </span>
              <span>Inventory, without the chaos.</span>
              <span className="text-[#CBD5E1] dark:text-[#2A3036]">|</span>
              <span className="text-[#64748B] dark:text-[#A7AAA8] font-normal">Next-Gen Multi-Warehouse</span>
            </div>
          </motion.div>

          {/* Main Headline with TextReveal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F5F3EE] leading-[1.12] sm:leading-[1.1]">
            <TextReveal
              text="Know your stock."
              className="block"
            />
            <TextReveal
              text="Control your business."
              delay={0.2}
              highlightWords={['Control', 'your', 'business.']}
              highlightClassName="text-[#F97316]"
            />
          </h1>

          {/* Supporting Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-[#475569] dark:text-[#A7AAA8] max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Manage inventory, track sales, monitor stock levels, and make smarter decisions from one powerful workspace.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
          >
            <motion.button
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onStartManaging}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-base font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm transition-all duration-150 flex items-center justify-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <span>Start Managing Inventory</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </motion.button>

            <motion.a
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#connected-story"
              onClick={scrollToDemo}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-base font-semibold text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#181D22] bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] transition-all duration-150 flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] shadow-xs"
            >
              <Play className="w-4 h-4 text-[#F97316] fill-[#F97316]" />
              <span>Explore Interactive Demo</span>
            </motion.a>
          </motion.div>

          {/* Honest Trust Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-3 text-xs text-[#64748B] dark:text-[#A7AAA8] font-medium"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>No credit card required</span>
            </div>
            <span className="hidden sm:inline text-[#CBD5E1] dark:text-[#2A3036]">•</span>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#F97316]" />
              <span>Instant 2-minute setup</span>
            </div>
            <span className="hidden sm:inline text-[#CBD5E1] dark:text-[#2A3036]">•</span>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Built for growing teams</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Product Preview Dashboard with scroll-linked lift */}
        <motion.div
          style={{
            scale: dashboardScale,
            y: dashboardY
          }}
          className="mt-12 md:mt-16"
        >
          <HeroDashboardPreview onQuickRestock={onQuickRestock} />
        </motion.div>
      </div>
    </section>
  );
};
