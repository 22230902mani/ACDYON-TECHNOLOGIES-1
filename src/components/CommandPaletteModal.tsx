import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutDashboard,
  Boxes,
  BarChart3,
  Moon,
  Sun,
  Sparkles,
  Zap,
  Tag,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerRestockDemo: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onTriggerRestockDemo
}) => {
  const { theme, toggleTheme } = useTheme();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const triggerConfettiEasterEgg = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const actions = [
    {
      id: 'goto-demo',
      title: 'Explore Product Workspace',
      category: 'Navigation',
      icon: LayoutDashboard,
      run: () => {
        onClose();
        document.getElementById('product-demo')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'goto-features',
      title: 'View Platform Features',
      category: 'Navigation',
      icon: Boxes,
      run: () => {
        onClose();
        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'goto-analytics',
      title: 'Inspect Stock Intelligence',
      category: 'Navigation',
      icon: BarChart3,
      run: () => {
        onClose();
        document.getElementById('analytics')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'goto-pricing',
      title: 'Compare Pricing Tiers',
      category: 'Navigation',
      icon: Tag,
      run: () => {
        onClose();
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'toggle-theme',
      title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      category: 'Preferences',
      icon: theme === 'dark' ? Sun : Moon,
      run: () => {
        toggleTheme();
        onClose();
      }
    },
    {
      id: 'sim-restock',
      title: 'Run Automated Batch Restock Simulation 🚀',
      category: 'Demo Simulation',
      icon: Zap,
      run: () => {
        onClose();
        triggerConfettiEasterEgg();
        onTriggerRestockDemo();
      }
    },
    {
      id: 'easter-egg',
      title: 'StockFlow High-Performance Easter Egg 🎉',
      category: 'Easter Egg',
      icon: Sparkles,
      run: () => {
        triggerConfettiEasterEgg();
        onClose();
      }
    }
  ];

  const filteredActions = actions.filter((act) =>
    act.title.toLowerCase().includes(search.toLowerCase()) ||
    act.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredActions.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % (filteredActions.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredActions[selectedIndex]) {
        filteredActions[selectedIndex].run();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-[#0F172A]/70 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl overflow-hidden text-[#0F172A] dark:text-[#F5F3EE]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-[#E2E8F0] dark:border-[#2A3036] bg-white dark:bg-[#181D22]">
              <Search className="w-5 h-5 text-[#64748B] dark:text-[#A7AAA8] mr-3 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8] focus:outline-none font-medium"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Actions List */}
            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              {filteredActions.length > 0 ? (
                filteredActions.map((action, idx) => {
                  const Icon = action.icon;
                  const isSelected = selectedIndex === idx;

                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => action.run()}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-colors text-left ${
                        isSelected
                          ? 'bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316] font-bold border border-[#FED7AA] dark:border-[#F97316]/30'
                          : 'text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#F97316]' : 'text-[#2563EB]'}`} />
                        <span>{action.title}</span>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${isSelected ? 'bg-[#F97316] text-white' : 'bg-[#F1F5F9] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]'}`}>
                        {action.category}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="py-8 text-center text-xs text-[#64748B] dark:text-[#A7AAA8]">
                  No matching commands found.
                </div>
              )}
            </div>

            {/* Footer helper */}
            <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#12161A] border-t border-[#E2E8F0] dark:border-[#2A3036] flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#A7AAA8]">
              <div className="flex items-center gap-3 font-medium">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
              <div className="font-bold text-[#F97316]">StockFlow Quick Console</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
