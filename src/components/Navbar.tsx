import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  Layers,
  Command,
  ChevronRight,
  ChevronDown,
  User as UserIcon,
  LayoutDashboard,
  Settings,
  LogOut,
  Sparkles
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../hooks/useAuth';
import { getInitials } from '../utils/avatar';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenSignIn: () => void;
  onOpenGetStarted: () => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  onOpenSignIn,
  onOpenGetStarted,
  onOpenProfile
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { user, isAuthenticated, signOut } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Click outside listener to close profile dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProfileDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'Product', href: '#connected-story' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Analytics', href: '#analytics' },
    { name: 'Pricing', href: '#pricing' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleNavigateDashboard = () => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    const demoElement = document.querySelector('#connected-story');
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

  const handleSignOut = async () => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    await signOut();
  };

  const initials = user ? getInitials(user.name) : 'U';
  const firstName = user ? user.name.split(' ')[0] : 'Account';

  // Stagger variants for initial entrance
  const navContainerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: 0.1,
        duration: 0.4
      }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.header
      variants={navContainerVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-white/95 dark:bg-[#0B0D0F]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#2A3036] shadow-sm'
          : 'py-4 md:py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <motion.a
            variants={navItemVariants}
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-xl active:scale-[0.98] transition-transform"
            aria-label="StockFlow Home"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] dark:bg-[#181D22] border border-transparent dark:border-[#2A3036] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
              <Layers className="w-5 h-5 text-[#F97316]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-1.5">
                StockFlow
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/20">
                  v2.4
                </span>
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation Links with animated underline */}
          <motion.nav
            variants={navItemVariants}
            className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xs"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isHovered = hoveredLink === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative px-3.5 py-1.5 text-sm font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] rounded-full transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] active:scale-[0.98]"
                >
                  <span className="relative z-10">{link.name}</span>
                  {isHovered && (
                    <motion.div
                      layoutId="navbarHoverPill"
                      className="absolute inset-0 bg-[#F1F5F9] dark:bg-[#20262D] rounded-full -z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {/* Subtle orange underline indicator */}
                  <span
                    className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#F97316] rounded-full transition-all duration-200 ${
                      isHovered ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </motion.nav>

          {/* Desktop Right CTAs & Controls */}
          <motion.div variants={navItemVariants} className="hidden md:flex items-center gap-2.5">
            {/* Dark Mode Toggle Button on Landing Page */}
            <ThemeToggle />

            {/* Quick Command Trigger */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette (Ctrl+K)"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] rounded-lg hover:border-[#F97316] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] shadow-xs active:scale-[0.97]"
            >
              <Command className="w-3.5 h-3.5 text-[#F97316]" />
              <span className="hidden lg:inline">Quick Actions</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#20262D] text-[#64748B] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
                ⌘K
              </kbd>
            </button>

            {/* Authenticated State vs Unauthenticated State */}
            {isAuthenticated && user ? (
              /* Authenticated User Menu Dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen((prev) => !prev)}
                  aria-expanded={profileDropdownOpen}
                  aria-haspopup="true"
                  className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-full bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] hover:border-[#F97316] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] shadow-xs active:scale-[0.97]"
                >
                  <div
                    className="w-7 h-7 rounded-full bg-[#F97316] flex items-center justify-center text-white text-xs font-bold shadow-xs shrink-0"
                  >
                    {initials}
                  </div>
                  <span className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE] max-w-[100px] truncate">
                    {firstName}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#64748B] dark:text-[#A7AAA8] transition-transform duration-200 ${
                      profileDropdownOpen ? 'rotate-180 text-[#F97316]' : ''
                    }`}
                  />
                </button>

                {/* Animated Dropdown Menu */}
                <AnimatePresence>
                  {profileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xl py-2 z-50 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-[#E2E8F0] dark:border-[#2A3036] bg-[#F8FAFC] dark:bg-[#12161A]">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl bg-[#F97316] flex items-center justify-center text-white text-sm font-bold shadow-sm shrink-0"
                          >
                            {initials}
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">
                              {user.name}
                            </span>
                            <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] truncate">
                              {user.email}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-[#2563EB] bg-[#EFF6FF] dark:bg-[#2563EB]/10 border border-[#BFDBFE] dark:border-[#2563EB]/30 px-2 py-0.5 rounded-md w-fit">
                          <Sparkles className="w-3 h-3 text-[#2563EB]" />
                          <span>{user.plan || 'Growth Plan'}</span>
                        </div>
                      </div>

                      <div className="py-1">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onOpenProfile();
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors active:scale-[0.99]"
                        >
                          <UserIcon className="w-4 h-4 text-[#F97316]" />
                          <span>Profile & Account</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleNavigateDashboard}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors active:scale-[0.99]"
                        >
                          <LayoutDashboard className="w-4 h-4 text-[#2563EB]" />
                          <span>Live Dashboard</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onOpenProfile();
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors active:scale-[0.99]"
                        >
                          <Settings className="w-4 h-4 text-[#64748B] dark:text-[#A7AAA8]" />
                          <span>Settings</span>
                        </button>
                      </div>

                      <div className="pt-1 border-t border-[#E2E8F0] dark:border-[#2A3036]">
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10 transition-colors active:scale-[0.99]"
                        >
                          <LogOut className="w-4 h-4 text-[#DC2626]" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Unauthenticated Actions */
              <>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="px-4 py-2.5 min-h-[40px] text-sm font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#181D22] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] active:scale-[0.97]"
                >
                  Sign In
                </button>

                <motion.button
                  whileHover={shouldReduceMotion ? {} : { y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={onOpenGetStarted}
                  className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-xl shadow-sm transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-white" />
                </motion.button>
              </>
            )}
          </motion.div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] active:scale-[0.95]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#0F172A] dark:text-[#F5F3EE]" /> : <Menu className="w-6 h-6 text-[#0F172A] dark:text-[#F5F3EE]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation with Background Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 top-[60px] bg-black/40 backdrop-blur-xs z-40"
            />

            {/* Slide Down Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden relative z-50 border-b border-[#E2E8F0] dark:border-[#2A3036] bg-white dark:bg-[#181D22] px-5 pt-4 pb-6 shadow-2xl max-h-[calc(100vh-70px)] overflow-y-auto"
            >
              {/* Authenticated User Banner for Mobile */}
              {isAuthenticated && user && (
                <div className="mb-4 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl bg-[#F97316] flex items-center justify-center text-white text-sm font-bold shadow-xs shrink-0"
                    >
                      {initials}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE] truncate">
                        {user.name}
                      </span>
                      <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] truncate">
                        {user.email}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenProfile();
                    }}
                    className="px-3 py-1.5 text-xs font-bold text-[#F97316] bg-[#FFF7ED] dark:bg-[#F97316]/10 border border-[#FED7AA] dark:border-[#F97316]/20 rounded-lg shrink-0 active:scale-[0.96]"
                  >
                    Profile
                  </button>
                </div>
              )}

              {/* Navigation links */}
              <div className="space-y-1.5 mb-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between px-4 py-3 min-h-[44px] text-base font-semibold text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] rounded-xl transition-colors active:scale-[0.98]"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#64748B] dark:text-[#A7AAA8]" />
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#2A3036] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 min-h-[44px] text-sm font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-[#F8FAFC] dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] rounded-xl active:scale-[0.98]"
                >
                  <span className="flex items-center gap-2">
                    <Command className="w-4 h-4 text-[#F97316]" />
                    Quick Command Palette
                  </span>
                  <kbd className="text-xs font-mono px-2 py-0.5 rounded bg-white dark:bg-[#20262D] text-[#64748B] dark:text-[#A7AAA8] border border-[#CBD5E1] dark:border-[#2A3036]">
                    Ctrl+K
                  </kbd>
                </button>

                {isAuthenticated && user ? (
                  /* Authenticated Mobile Actions */
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenProfile();
                      }}
                      className="w-full py-3 min-h-[44px] text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#181D22] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] rounded-xl transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <UserIcon className="w-4 h-4 text-[#F97316]" />
                      <span>My Profile</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full py-3 min-h-[44px] text-sm font-bold text-[#DC2626] bg-[#FEF2F2] dark:bg-[#FEF2F2]/10 hover:bg-[#FEE2E2] border border-[#FECACA] dark:border-[#DC2626]/30 rounded-xl transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  /* Unauthenticated Mobile Actions */
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenSignIn();
                      }}
                      className="w-full py-3 min-h-[44px] text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#181D22] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] rounded-xl transition-colors active:scale-[0.98]"
                    >
                      Sign In
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenGetStarted();
                      }}
                      className="w-full py-3.5 min-h-[46px] text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <span>Get Started Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
