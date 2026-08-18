import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShieldCheck,
  Mail,
  Calendar,
  Layers,
  LogOut,
  Sparkles,
  ExternalLink,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getInitials } from '../utils/avatar';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateDashboard?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  onNavigateDashboard
}) => {
  const { user, signOut } = useAuth();

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  const initials = getInitials(user.name);

  const formattedDate = (() => {
    try {
      return new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Recent Member';
    }
  })();

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

  const handleDashboardClick = () => {
    onClose();
    if (onNavigateDashboard) {
      onNavigateDashboard();
    } else {
      const demoElement = document.getElementById('product-demo');
      if (demoElement) {
        demoElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="User Profile"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-xs overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl overflow-hidden my-auto text-[#0F172A] dark:text-[#F5F3EE]"
        >
          {/* Modal Header Bar */}
          <div className="flex items-center justify-between px-6 sm:px-8 pt-6 pb-4 border-b border-[#E2E8F0] dark:border-[#2A3036]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316] flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#A7AAA8]">
                StockFlow Identity
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              aria-label="Close profile modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* User Hero Section with Initials Avatar */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              {/* Circular Avatar */}
              <div className="relative shrink-0">
                <div
                  className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-[#F97316] flex items-center justify-center text-white font-black text-2xl sm:text-3xl shadow-sm"
                >
                  {initials}
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#16A34A] border-2 border-white dark:border-[#181D22] flex items-center justify-center text-white shadow-sm"
                  title="Active Session"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* User Identity Info */}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">
                    {user.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F0FDF4] dark:bg-[#16A34A]/10 text-[#15803D] dark:text-[#22C55E] border border-[#BBF7D0] dark:border-[#16A34A]/30">
                    Active
                  </span>
                </div>

                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-[#64748B] dark:text-[#A7AAA8] truncate">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-[#2563EB]" />
                  <span className="truncate">{user.email}</span>
                </div>

                <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] font-semibold">
                  {user.role || 'Inventory Director'} · {user.plan || 'Growth Plan'}
                </p>
              </div>
            </div>

            {/* Account Metadata Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                  Subscription Plan
                </span>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  {user.plan || 'Growth Plan'}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                  Member Since
                </span>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  {formattedDate}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                  Account Security
                </span>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  Verified Session
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#F97316]" />
                  Storage Node
                </span>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  Local Isolated Store
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleDashboardClick}
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <span>Launch Live Dashboard</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </button>

              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10 border border-[#FECACA] dark:border-[#DC2626]/30 transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
              >
                <LogOut className="w-4 h-4 text-[#DC2626]" />
                <span>Sign Out of StockFlow</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
