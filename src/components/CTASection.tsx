import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Mail, ShieldCheck, Zap } from 'lucide-react';

interface CTASectionProps {
  onGetStarted: () => void;
  onViewDashboard: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onGetStarted, onViewDashboard }) => {
  const shouldReduceMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        onGetStarted();
      }, 600);
    } else {
      onGetStarted();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-[#F8FAFC] dark:bg-[#0B0D0F] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Solid Dark Navy Banner */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative p-8 sm:p-12 md:p-16 rounded-3xl bg-[#0F172A] dark:bg-[#12161A] border border-transparent dark:border-[#2A3036] shadow-2xl overflow-hidden text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#F97316] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for Immediate Deployment</span>
          </motion.div>

          {/* Headline */}
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            Take control of your inventory.
          </motion.h2>

          {/* Supporting Copy */}
          <motion.p variants={itemVariants} className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto mb-8 leading-relaxed">
            Bring products, orders, and insights into one focused workspace. Join growing retailers and distributors managing stock with precision.
          </motion.p>

          {/* Email Quick-Start Bar */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-2.5 mb-6"
          >
            <div className="relative w-full">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
              <input
                type="email"
                required
                placeholder="Enter work email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F97316] shadow-sm font-medium"
              />
            </div>
            <motion.button
              whileHover={shouldReduceMotion ? {} : { y: -1 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-lg transition-all shrink-0 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F97316]"
            >
              {submitted ? (
                <span>Launching...</span>
              ) : (
                <>
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Secondary Action */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 text-xs font-semibold">
            <button
              type="button"
              onClick={onViewDashboard}
              className="text-[#CBD5E1] hover:text-white underline underline-offset-4 transition-colors focus:outline-none"
            >
              View Live Dashboard Demo
            </button>
          </motion.div>

          {/* Trust points */}
          <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#CBD5E1] font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>14-day full access trial</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#F97316]" />
              <span>Instant data migration</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
