import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Search,
  Plus,
  ShoppingCart,
  CheckCircle2,
  Clock,
  XCircle,
  RotateCcw,
  Trash2,
  X,
  PackageCheck
} from 'lucide-react';
import type { DashboardOrder, DashboardProduct, OrderStatus } from '../../../types/dashboard';

interface OrdersViewProps {
  orders: DashboardOrder[];
  products: DashboardProduct[];
  onAddOrder: (order: Omit<DashboardOrder, 'id' | 'orderNumber' | 'date'>) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onDeleteOrder: (id: string) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  products,
  onAddOrder,
  onUpdateOrderStatus,
  onDeleteOrder
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    customer: '',
    productId: products[0]?.id || '',
    quantity: '1',
    status: 'pending' as OrderStatus
  });
  const [formError, setFormError] = useState('');

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customer.trim()) {
      setFormError('Customer name is required.');
      return;
    }

    const selectedProd = products.find((p) => p.id === formData.productId) || products[0];
    const qty = parseInt(formData.quantity, 10) || 1;
    const amount = selectedProd ? selectedProd.price * qty : 1000 * qty;

    onAddOrder({
      customer: formData.customer.trim(),
      product: selectedProd ? selectedProd.name : 'Custom Item',
      quantity: qty,
      amount,
      status: formData.status
    });

    setIsAddModalOpen(false);
    setFormData({
      customer: '',
      productId: products[0]?.id || '',
      quantity: '1',
      status: 'pending'
    });
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F0FDF4] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#BBF7D0] dark:border-[#065F46]">
            <CheckCircle2 className="w-3 h-3 text-[#16A34A] dark:text-[#4ADE80]" />
            Completed
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EFF6FF] dark:bg-[#1E293B] text-[#1D4ED8] dark:text-[#60A5FA] border border-[#BFDBFE] dark:border-[#334155]">
            <RotateCcw className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
            Processing
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF7ED] dark:bg-[#7C2D12]/40 text-[#C2410C] dark:text-[#FB923C] border border-[#FED7AA] dark:border-[#9A3412]">
            <Clock className="w-3 h-3 text-[#F97316] dark:text-[#FB923C]" />
            Pending
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]">
            <XCircle className="w-3 h-3 text-[#DC2626] dark:text-[#F87171]" />
            Cancelled
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm"
      >
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              Orders & Dispatch Pipeline
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#F1F5F9] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
              {orders.length} Total Orders
            </span>
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
            Monitor customer shipments, fulfill pick-lists, and manage dispatch statuses.
          </p>
        </div>

        <motion.button
          whileHover={shouldReduceMotion ? {} : { y: -1 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => {
            setFormError('');
            setIsAddModalOpen(true);
          }}
          className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Order</span>
        </motion.button>
      </motion.div>

      {/* Fulfillment Flow Pipeline Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#F97316] flex items-center gap-1.5">
            <PackageCheck className="w-4 h-4" />
            Dispatch Stage Distribution
          </span>
          <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Real-time queue</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Pending Verification', count: orders.filter((o) => o.status === 'pending').length, color: 'text-[#F97316]', bg: 'bg-[#FFF7ED] dark:bg-[#F97316]/10', border: 'border-[#FED7AA] dark:border-[#F97316]/30' },
            { label: 'Processing / Picking', count: orders.filter((o) => o.status === 'processing').length, color: 'text-[#2563EB]', bg: 'bg-[#EFF6FF] dark:bg-[#2563EB]/10', border: 'border-[#BFDBFE] dark:border-[#2563EB]/30' },
            { label: 'Completed Deliveries', count: orders.filter((o) => o.status === 'completed').length, color: 'text-[#16A34A]', bg: 'bg-[#F0FDF4] dark:bg-[#16A34A]/10', border: 'border-[#BBF7D0] dark:border-[#16A34A]/30' },
            { label: 'Cancelled / Returned', count: orders.filter((o) => o.status === 'cancelled').length, color: 'text-[#DC2626]', bg: 'bg-[#FEF2F2] dark:bg-[#DC2626]/10', border: 'border-[#FECACA] dark:border-[#DC2626]/30' }
          ].map((pipe) => (
            <div
              key={pipe.label}
              className={`p-3 rounded-xl border ${pipe.bg} ${pipe.border}`}
            >
              <div className={`text-xl font-black ${pipe.color}`}>{pipe.count}</div>
              <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] font-medium truncate mt-0.5">{pipe.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
            <input
              type="text"
              placeholder="Search by Order ID, customer, or product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {['all', 'pending', 'processing', 'completed', 'cancelled'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-[#0F172A] dark:bg-[#F97316] text-white'
                    : 'bg-[#F8FAFC] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#E2E8F0] dark:border-[#2A3036]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table with animated row entry */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8] font-bold bg-[#F8FAFC] dark:bg-[#12161A]">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Product Line</th>
                <th className="py-3.5 px-4">Quantity</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4">Order Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Update / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#2A3036]">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, idx) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: shouldReduceMotion ? 0 : idx * 0.03 }}
                    className="hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]/50 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {order.orderNumber}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                      {order.customer}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569] dark:text-[#A7AAA8]">
                      {order.product}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#0F172A] dark:text-[#F5F3EE]">
                      {order.quantity} units
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0F172A] dark:text-[#F5F3EE] font-mono">
                      ₹{order.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-[#64748B] dark:text-[#A7AAA8]">
                      {order.date}
                    </td>
                    <td className="py-3.5 px-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="px-2 py-1 rounded bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-[11px] text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:border-[#F97316]"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => onDeleteOrder(order.id)}
                          className="p-1 rounded text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10 transition-colors"
                          title="Delete Order"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-[#64748B] dark:text-[#A7AAA8] space-y-2">
                    <ShoppingCart className="w-8 h-8 text-[#64748B] dark:text-[#A7AAA8] mx-auto opacity-40" />
                    <div>No outbound orders matching your criteria.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Create Order Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
            onClick={() => setIsAddModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl p-6 space-y-4 my-auto text-[#0F172A] dark:text-[#F5F3EE]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Create Outbound Order</h3>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1 rounded text-[#64748B] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {formError && (
                <div className="p-3 rounded-lg bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 border border-[#FECACA] dark:border-[#991B1B] text-[#B91C1C] dark:text-[#F87171] text-xs font-semibold">
                  {formError}
                </div>
              )}

              <form onSubmit={handleCreateOrder} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Customer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Corporation"
                    value={formData.customer}
                    onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Select Product</label>
                  <select
                    value={formData.productId}
                    onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (₹{p.price.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Order Quantity</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Initial Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as OrderStatus })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#2A3036]">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="w-1/2 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2 rounded-lg text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm"
                  >
                    Confirm Order
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
