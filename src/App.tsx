import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ConnectedProductStory } from './components/ConnectedProductStory';
import { InteractiveProductDemo } from './components/InteractiveProductDemo';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { AnalyticsSection } from './components/AnalyticsSection';
import { PricingPreview } from './components/PricingPreview';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { QuickRestockModal } from './components/QuickRestockModal';
import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { ScrollProgressBar } from './components/animations/ScrollProgressBar';
import { ParticleBackground } from './components/animations/ParticleBackground';
import { useAuth } from './hooks/useAuth';
import type { ProductItem } from './types';
import { CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const App: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedRestockProduct, setSelectedRestockProduct] = useState<ProductItem | null>(null);
  const [authModal, setAuthModal] = useState<{
    isOpen: boolean;
    mode: 'signin' | 'signup';
    planName?: string;
  }>({
    isOpen: false,
    mode: 'signup'
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Global Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleConfirmRestock = (product: ProductItem, addedQuantity: number) => {
    showToast(`Purchase Order created: +${addedQuantity} units for ${product.name} (${product.sku})`);
  };

  const handleTriggerRestockDemo = () => {
    showToast(`🚀 Automated PO Batch generated for 4 critical low-stock SKUs!`);
  };

  // If authenticated, render the full SaaS Dashboard application
  if (isAuthenticated) {
    return (
      <DashboardLayout
        onSignOut={() => showToast('Signed out of StockFlow successfully.')}
      />
    );
  }

  // Otherwise, render the public marketing/landing page with unified cinematic animation system
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0D0F] text-[#0F172A] dark:text-[#F5F3EE] font-sans transition-colors duration-200 overflow-x-hidden selection:bg-[#F97316] selection:text-white relative">
      {/* Interactive Particle Network Canvas Background */}
      <ParticleBackground />

      {/* Global Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0F172A] text-white shadow-2xl border border-slate-800 text-xs font-semibold"
          >
            <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navbar */}
      <Navbar
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenSignIn={() => setAuthModal({ isOpen: true, mode: 'signin' })}
        onOpenGetStarted={() => setAuthModal({ isOpen: true, mode: 'signup' })}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Content Connected Narrative */}
      <main id="main-content">
        {/* Section 1: Hero with Scroll-linked Transformation & Text Reveal */}
        <Hero
          onStartManaging={() => setAuthModal({ isOpen: true, mode: 'signup' })}
          onQuickRestock={(product) => setSelectedRestockProduct(product)}
        />

        {/* Section 2: Connected Product Story with Animated Connector Lines */}
        <ConnectedProductStory
          onQuickRestock={(product) => setSelectedRestockProduct(product)}
        />

        {/* Section 3: Interactive Multi-Tab Workspace Experience */}
        <InteractiveProductDemo
          onQuickRestock={(product) => setSelectedRestockProduct(product)}
        />

        {/* Section 4: Scale Features Grid */}
        <Features />

        {/* Section 5: Connected How-It-Works Progressive Timeline */}
        <HowItWorks />

        {/* Section 6: Animated Stock Intelligence Chart & Count-up Metrics */}
        <AnalyticsSection />

        {/* Section 7: Transparent Pricing Comparison */}
        <PricingPreview
          onSelectPlan={(plan) => setAuthModal({ isOpen: true, mode: 'signup', planName: plan })}
        />

        {/* Section 8: Final CTA with Focal Point & Action */}
        <CTASection
          onGetStarted={() => setAuthModal({ isOpen: true, mode: 'signup' })}
          onViewDashboard={() => {
            document.getElementById('product-demo')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </main>

      {/* Footer */}
      <Footer onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

      {/* Modals & Dialogs */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onTriggerRestockDemo={handleTriggerRestockDemo}
      />

      <QuickRestockModal
        product={selectedRestockProduct}
        onClose={() => setSelectedRestockProduct(null)}
        onConfirmRestock={handleConfirmRestock}
      />

      <AuthModal
        isOpen={authModal.isOpen}
        initialMode={authModal.mode}
        planName={authModal.planName}
        onClose={() => setAuthModal((prev) => ({ ...prev, isOpen: false }))}
        onSuccess={showToast}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
};

export default App;
