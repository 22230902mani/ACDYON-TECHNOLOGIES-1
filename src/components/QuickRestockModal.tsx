import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Boxes } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { ProductItem } from '../types';

interface QuickRestockModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onConfirmRestock: (product: ProductItem, addedQuantity: number) => void;
}

export const QuickRestockModal: React.FC<QuickRestockModalProps> = ({
  product,
  onClose,
  onConfirmRestock
}) => {
  const [quantity, setQuantity] = useState(25);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) return null;

  const handleConfirm = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmRestock(product, quantity);
      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch {
        // ignore
      }
      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  const newStock = product.stock + quantity;
  const estimatedCost = (product.price * 0.65) * quantity; // wholesale estimate

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Restock Product Modal"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-xs"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md rounded-3xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl overflow-hidden p-6 space-y-5 text-[#0F172A] dark:text-[#F5F3EE]"
        >
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/30 text-[#F97316]">
                <Boxes className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-[#2563EB] dark:text-[#3B82F6] font-bold">
                  {product.sku}
                </span>
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE] line-clamp-1">
                  {product.name}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close restock modal"
              className="p-1.5 rounded-lg text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current vs Target Stock Info */}
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-xs">
            <div>
              <span className="text-[#64748B] dark:text-[#A7AAA8]">Current In-Stock:</span>
              <div className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] mt-0.5">
                {product.stock} units
              </div>
              <div className="text-[10px] text-[#64748B] dark:text-[#A7AAA8]">Min Buffer: {product.minThreshold}</div>
            </div>

            <div>
              <span className="text-[#64748B] dark:text-[#A7AAA8]">New Projected Stock:</span>
              <div className="text-sm font-bold text-[#16A34A] dark:text-[#22C55E] mt-0.5">
                {newStock} units
              </div>
              <div className="text-[10px] text-[#16A34A] dark:text-[#22C55E] font-bold">Status: Optimal</div>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              Restock Purchase Quantity:
            </label>
            <div className="flex items-center justify-between p-2 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036]">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(5, quantity - 5))}
                className="p-2 rounded-lg bg-white dark:bg-[#20262D] text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#2A3036] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="text-lg font-black text-[#0F172A] dark:text-[#F5F3EE] font-mono">
                {quantity} units
              </span>

              <button
                type="button"
                onClick={() => setQuantity(quantity + 5)}
                className="p-2 rounded-lg bg-white dark:bg-[#20262D] text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#2A3036] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cost Estimate Pill */}
          <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/30">
            <span className="text-[#64748B] dark:text-[#A7AAA8] font-medium">Wholesale PO Valuation:</span>
            <span className="font-bold text-[#F97316] font-mono text-sm">
              ₹{Math.round(estimatedCost).toLocaleString('en-IN')}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 py-2.5 rounded-xl text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleConfirm}
              className="w-1/2 py-2.5 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? 'Submitting PO...' : 'Confirm PO Restock'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
