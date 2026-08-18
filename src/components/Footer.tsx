import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Command, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCommandPalette }) => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-[#CBD5E1] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ staggerChildren: shouldReduceMotion ? 0 : 0.08 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12"
        >
          {/* Brand Column (2 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="col-span-2 space-y-4"
          >
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F97316] flex items-center justify-center text-white shadow-sm">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                StockFlow
              </span>
            </a>

            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              Modern inventory management software designed to give small and medium-sized businesses complete clarity and control over stock operations.
            </p>

            {/* Operational Status Pill */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#1E293B] border border-slate-700 text-xs text-white">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
              <span>All Systems Operational</span>
            </div>
          </motion.div>

          {/* Product Links */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
            className="space-y-3"
          >
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Product
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#product-demo" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Overview</a></li>
              <li><a href="#features" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Features</a></li>
              <li><a href="#analytics" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Analytics</a></li>
              <li><a href="#pricing" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Pricing</a></li>
            </ul>
          </motion.div>

          {/* Company & Resources */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.18 }}
            className="space-y-3"
          >
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">About Us</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Contact</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Documentation</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Help Center</a></li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.26 }}
            className="space-y-3"
          >
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-[#94A3B8] hover:text-[#F97316] transition-colors">Security Overview</a></li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar with Keyboard Hint & Back to top */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div>
            © {new Date().getFullYear()} StockFlow Technologies. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="flex items-center gap-1.5 hover:text-[#F97316] transition-colors"
            >
              <Command className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Press <strong>Ctrl+K</strong> for quick command actions</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-lg bg-[#1E293B] hover:bg-slate-700 border border-slate-700 text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4 text-[#F97316]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
