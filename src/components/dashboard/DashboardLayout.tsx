import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  LayoutDashboard,
  Boxes,
  ShoppingCart,
  Truck,
  BarChart3,
  Bell,
  User as UserIcon,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  ChevronDown,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';
import { useAuth } from '../../hooks/useAuth';
import { dashboardService } from '../../services/dashboardService';
import { getInitials } from '../../utils/avatar';
import type { DashboardView, DashboardProduct, DashboardOrder, Supplier, NotificationItem } from '../../types/dashboard';

// Views
import { OverviewView } from './views/OverviewView';
import { InventoryView } from './views/InventoryView';
import { OrdersView } from './views/OrdersView';
import { SuppliersView } from './views/SuppliersView';
import { AnalyticsView } from './views/AnalyticsView';
import { NotificationsView } from './views/NotificationsView';
import { ProfileView } from './views/ProfileView';
import { SettingsView } from './views/SettingsView';

interface DashboardLayoutProps {
  onSignOut: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ onSignOut }) => {
  const { user, signOut } = useAuth();
  const [currentView, setCurrentView] = useState<DashboardView>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsTrayOpen, setNotificationsTrayOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // User-scoped data state
  const [products, setProducts] = useState<DashboardProduct[]>([]);
  const [orders, setOrders] = useState<DashboardOrder[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Load data for the authenticated user
  const loadUserData = useCallback(() => {
    if (!user) return;
    setProducts(dashboardService.getProducts(user.id));
    setOrders(dashboardService.getOrders(user.id));
    setSuppliers(dashboardService.getSuppliers(user.id));
    setNotifications(dashboardService.getNotifications(user.id));
  }, [user]);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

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

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotificationsTrayOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProfileDropdownOpen(false);
        setNotificationsTrayOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSignOut = async () => {
    await signOut();
    onSignOut();
  };

  // CRUD Handlers for Inventory
  const handleAddProduct = (prod: Omit<DashboardProduct, 'id' | 'status' | 'lastRestocked' | 'velocity'>) => {
    if (!user) return;
    dashboardService.addProduct(user.id, prod);
    loadUserData();
    showToast(`Added ${prod.name} to inventory.`);
  };

  const handleUpdateProduct = (id: string, updates: Partial<DashboardProduct>) => {
    if (!user) return;
    dashboardService.updateProduct(user.id, id, updates);
    loadUserData();
    showToast(`Updated product details.`);
  };

  const handleDeleteProduct = (id: string) => {
    if (!user) return;
    dashboardService.deleteProduct(user.id, id);
    loadUserData();
    showToast(`Product removed from catalog.`);
  };

  // CRUD Handlers for Orders
  const handleAddOrder = (order: Omit<DashboardOrder, 'id' | 'orderNumber' | 'date'>) => {
    if (!user) return;
    dashboardService.addOrder(user.id, order);
    loadUserData();
    showToast(`Order created for ${order.customer}.`);
  };

  const handleUpdateOrderStatus = (id: string, status: DashboardOrder['status']) => {
    if (!user) return;
    dashboardService.updateOrderStatus(user.id, id, status);
    loadUserData();
    showToast(`Order status updated to ${status}.`);
  };

  const handleDeleteOrder = (id: string) => {
    if (!user) return;
    dashboardService.deleteOrder(user.id, id);
    loadUserData();
    showToast(`Order deleted.`);
  };

  // CRUD Handlers for Suppliers
  const handleAddSupplier = (sup: Omit<Supplier, 'id'>) => {
    if (!user) return;
    dashboardService.addSupplier(user.id, sup);
    loadUserData();
    showToast(`Registered supplier ${sup.company}.`);
  };

  const handleUpdateSupplier = (id: string, updates: Partial<Supplier>) => {
    if (!user) return;
    dashboardService.updateSupplier(user.id, id, updates);
    loadUserData();
    showToast(`Supplier details updated.`);
  };

  const handleDeleteSupplier = (id: string) => {
    if (!user) return;
    dashboardService.deleteSupplier(user.id, id);
    loadUserData();
    showToast(`Supplier removed.`);
  };

  // Notification Handlers
  const handleMarkNotifRead = (id: string) => {
    if (!user) return;
    dashboardService.markNotificationAsRead(user.id, id);
    loadUserData();
  };

  const handleMarkAllNotifsRead = () => {
    if (!user) return;
    dashboardService.markAllNotificationsAsRead(user.id);
    loadUserData();
    showToast(`All notifications marked as read.`);
  };

  const handleClearNotifs = () => {
    if (!user) return;
    dashboardService.clearAllNotifications(user.id);
    loadUserData();
    showToast(`Notification history cleared.`);
  };

  const handleResetData = () => {
    if (!user) return;
    dashboardService.resetWorkspaceData(user.id);
    loadUserData();
    showToast(`Workspace data reset to default demo dataset.`);
  };

  const stats = user ? dashboardService.getStats(user.id) : {
    totalProducts: 0,
    totalInventoryValue: 0,
    lowStockCount: 0,
    totalOrdersCount: 0,
    monthlyRevenue: 0,
    activeWarehouses: 3
  };

  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const initials = user ? getInitials(user.name) : 'U';

  const navItems: { id: DashboardView; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'suppliers', label: 'Suppliers', icon: Truck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifCount },
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const viewTitles: Record<DashboardView, { title: string; subtitle: string }> = {
    dashboard: { title: 'Dashboard Overview', subtitle: 'Live inventory balances & order velocity' },
    inventory: { title: 'Inventory Management', subtitle: 'Catalog items, reorder buffers & pricing' },
    orders: { title: 'Order Fulfillment', subtitle: 'Outbound shipments & dispatch queue' },
    suppliers: { title: 'Supplier Directory', subtitle: 'Procurement partners & lead times' },
    analytics: { title: 'Analytics & Intelligence', subtitle: 'Sales trajectory & stock turnover' },
    notifications: { title: 'System Notifications', subtitle: 'Real-time alerts & safety thresholds' },
    profile: { title: 'User Profile', subtitle: 'Account credentials & workspace details' },
    settings: { title: 'Workspace Settings', subtitle: 'Preferences & alert configuration' }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0D0F] text-[#0F172A] dark:text-[#F5F3EE] font-sans selection:bg-[#F97316] selection:text-white transition-colors duration-200">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0F172A] dark:bg-[#181D22] text-white shadow-xl border border-slate-700 dark:border-[#2A3036] text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FIXED PERMANENT DESKTOP DARK NAVY SIDEBAR (Fixed 256px width & height) */}
      <motion.aside
        initial={{ x: shouldReduceMotion ? 0 : -20, opacity: shouldReduceMotion ? 1 : 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 h-screen bg-[#0F172A] z-40 p-4 justify-between border-r border-slate-800 shrink-0 overflow-y-auto select-none"
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-lg bg-[#F97316] flex items-center justify-center text-white font-black shadow-sm shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm text-white tracking-tight truncate">StockFlow</div>
              <div className="text-[10px] font-semibold text-[#F97316] uppercase tracking-wider">Enterprise OS</div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1" aria-label="Dashboard Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentView(item.id)}
                  className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors active:scale-[0.98] ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-[#1E293B]'
                  }`}
                >
                  {/* Animated active indicator pill */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 rounded-lg bg-[#F97316] shadow-sm"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30
                      }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#94A3B8]'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && item.badge > 0 ? (
                    <span
                      className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        isActive ? 'bg-white text-[#F97316]' : 'bg-[#DC2626] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: User Card & Sign Out */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div
            onClick={() => setCurrentView('profile')}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#1E293B] transition-all active:scale-[0.98] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#F97316] flex items-center justify-center text-white font-bold text-xs shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-xs text-white truncate">{user?.name}</div>
              <div className="text-[10px] text-[#94A3B8] truncate">{user?.email}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full py-2.5 px-3 min-h-[40px] rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-[#DC2626] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </motion.aside>

      {/* MOBILE TOP BAR (Only visible on mobile screens < md) */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0F172A] text-white sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#F97316] flex items-center justify-center text-white shrink-0">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-sm">StockFlow</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setCurrentView('notifications')}
            className="relative p-2.5 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[#1E293B] text-slate-200 active:scale-[0.95]"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#DC2626] text-[9px] font-bold text-white flex items-center justify-center">
                {unreadNotifCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[#1E293B] text-white active:scale-[0.95]"
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER WITH BACKDROP OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 top-[56px] bg-black/50 backdrop-blur-xs z-40"
            />

            {/* Slide Down Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="md:hidden relative z-50 bg-[#0F172A] border-b border-slate-800 p-4 space-y-3 max-h-[calc(100vh-60px)] overflow-y-auto shadow-2xl"
            >
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setCurrentView(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-xs font-semibold transition-all active:scale-[0.98] ${
                        isActive ? 'bg-[#F97316] text-white font-bold' : 'text-[#CBD5E1] hover:bg-[#1E293B]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && item.badge > 0 ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DC2626] text-white">
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full py-3 min-h-[44px] rounded-xl text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out of StockFlow</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN APPLICATION CONTAINER (Offset by fixed 256px on md+ viewports) */}
      <div className="md:ml-64 flex-1 flex flex-col min-w-0 min-h-screen">
        {/* TOP HEADER */}
        <header className="px-4 sm:px-6 py-3.5 bg-white dark:bg-[#12161A] border-b border-[#E2E8F0] dark:border-[#2A3036] flex items-center justify-between gap-4 sticky top-0 z-30 shadow-xs transition-colors">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE] tracking-tight">
              {viewTitles[currentView]?.title || 'StockFlow'}
            </h1>
            <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] hidden sm:block">
              {viewTitles[currentView]?.subtitle || 'Dashboard'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search */}
            <div className="hidden lg:flex items-center relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
              <input
                type="text"
                placeholder="Search items, SKU, orders..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
              />
            </div>

            {/* Dark / Light Mode Toggle Button */}
            <ThemeToggle />

            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotificationsTrayOpen(!notificationsTrayOpen)}
                className="relative p-2 rounded-lg text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#181D22] transition-colors border border-[#E2E8F0] dark:border-[#2A3036] active:scale-[0.96]"
                aria-label="View notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#DC2626] text-[9px] font-bold text-white flex items-center justify-center">
                    {unreadNotifCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notificationsTrayOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xl p-4 z-50 space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Notifications</span>
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentView('notifications');
                          setNotificationsTrayOpen(false);
                        }}
                        className="text-[11px] font-bold text-[#2563EB] dark:text-[#F97316] hover:underline"
                      >
                        View All ({notifications.length})
                      </button>
                    </div>

                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {notifications.slice(0, 3).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            handleMarkNotifRead(n.id);
                            setCurrentView('notifications');
                            setNotificationsTrayOpen(false);
                          }}
                          className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#E2E8F0] dark:border-[#2A3036] cursor-pointer text-xs space-y-1 active:scale-[0.98] transition-transform"
                        >
                          <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE] flex items-center justify-between">
                            <span>{n.title}</span>
                            {!n.read && <span className="w-2 h-2 rounded-full bg-[#F97316]" />}
                          </div>
                          <p className="text-[11px] text-[#475569] dark:text-[#A7AAA8] line-clamp-1">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-lg bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D] transition-colors active:scale-[0.97]"
              >
                <div className="w-7 h-7 rounded bg-[#F97316] flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {initials}
                </div>
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] max-w-[100px] truncate hidden sm:inline">
                  {user?.name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B] dark:text-[#A7AAA8]" />
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-xl py-1 z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-[#E2E8F0] dark:border-[#2A3036] bg-[#F8FAFC] dark:bg-[#12161A]">
                      <div className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE] truncate">{user?.name}</div>
                      <div className="text-[11px] text-[#475569] dark:text-[#A7AAA8] truncate">{user?.email}</div>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentView('profile');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors active:scale-[0.99]"
                      >
                        <UserIcon className="w-4 h-4 text-[#F97316]" />
                        <span>Profile & Account</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCurrentView('dashboard');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors active:scale-[0.99]"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#2563EB]" />
                        <span>Dashboard</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCurrentView('settings');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#0F172A] dark:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors active:scale-[0.99]"
                      >
                        <Settings className="w-4 h-4 text-[#475569] dark:text-[#A7AAA8]" />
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
          </div>
        </header>

        {/* MAIN VIEW CONTENT CONTAINER */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              {currentView === 'dashboard' && (
                <OverviewView
                  stats={stats}
                  products={products}
                  orders={orders}
                  onNavigate={(v) => setCurrentView(v)}
                  onOpenAddProduct={() => setIsAddProductOpen(true)}
                />
              )}

              {currentView === 'inventory' && (
                <InventoryView
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  isAddModalOpen={isAddProductOpen}
                  setIsAddModalOpen={setIsAddProductOpen}
                />
              )}

              {currentView === 'orders' && (
                <OrdersView
                  orders={orders}
                  products={products}
                  onAddOrder={handleAddOrder}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onDeleteOrder={handleDeleteOrder}
                />
              )}

              {currentView === 'suppliers' && (
                <SuppliersView
                  suppliers={suppliers}
                  onAddSupplier={handleAddSupplier}
                  onUpdateSupplier={handleUpdateSupplier}
                  onDeleteSupplier={handleDeleteSupplier}
                />
              )}

              {currentView === 'analytics' && <AnalyticsView />}

              {currentView === 'notifications' && (
                <NotificationsView
                  notifications={notifications}
                  onMarkAsRead={handleMarkNotifRead}
                  onMarkAllAsRead={handleMarkAllNotifsRead}
                  onClearAll={handleClearNotifs}
                />
              )}

              {currentView === 'profile' && <ProfileView onSignOut={handleSignOut} />}

              {currentView === 'settings' && <SettingsView onResetData={handleResetData} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
