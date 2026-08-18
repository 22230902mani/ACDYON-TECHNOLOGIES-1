import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Truck,
  Mail,
  Phone,
  Edit2,
  Trash2,
  X,
  Clock,
  Building
} from 'lucide-react';
import type { Supplier } from '../../../types/dashboard';

interface SuppliersViewProps {
  suppliers: Supplier[];
  onAddSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  onUpdateSupplier: (id: string, updates: Partial<Supplier>) => void;
  onDeleteSupplier: (id: string) => void;
}

export const SuppliersView: React.FC<SuppliersViewProps> = ({
  suppliers,
  onAddSupplier,
  onUpdateSupplier,
  onDeleteSupplier
}) => {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productsSupplied: '',
    status: 'Active' as Supplier['status'],
    leadTimeDays: '3'
  });
  const [formError, setFormError] = useState('');

  const openAddModal = () => {
    setEditingSupplier(null);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      productsSupplied: '',
      status: 'Active',
      leadTimeDays: '3'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (s: Supplier) => {
    setEditingSupplier(s);
    setFormData({
      name: s.name,
      company: s.company,
      email: s.email,
      phone: s.phone,
      productsSupplied: s.productsSupplied.join(', '),
      status: s.status,
      leadTimeDays: s.leadTimeDays.toString()
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim()) {
      setFormError('Please fill out all required fields.');
      return;
    }

    const leadTimeDays = parseInt(formData.leadTimeDays, 10) || 3;
    const productsSupplied = formData.productsSupplied
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    if (editingSupplier) {
      onUpdateSupplier(editingSupplier.id, {
        name: formData.name.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        productsSupplied: productsSupplied.length ? productsSupplied : ['General Items'],
        status: formData.status,
        leadTimeDays
      });
    } else {
      onAddSupplier({
        name: formData.name.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        productsSupplied: productsSupplied.length ? productsSupplied : ['General Items'],
        status: formData.status,
        leadTimeDays
      });
    }

    setIsModalOpen(false);
    setEditingSupplier(null);
  };

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.company.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              Supplier Directory
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#F1F5F9] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
              {suppliers.length} Vendors Active
            </span>
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
            Manage vendor networks, lead-time commitments, and supply reliability.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Supplier</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
          <input
            type="text"
            placeholder="Search by contact name, company, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
          />
        </div>
      </div>

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSuppliers.length > 0 ? (
          filteredSuppliers.map((supplier, idx) => (
            <motion.div
              key={supplier.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              whileHover={{ y: -2 }}
              className="p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#BFDBFE] dark:border-[#334155] flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] font-bold text-sm shrink-0">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0F172A] dark:text-[#F5F3EE]">{supplier.company}</h3>
                    <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">Contact: {supplier.name}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    supplier.status === 'Active'
                      ? 'bg-[#F0FDF4] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#BBF7D0] dark:border-[#065F46]'
                      : supplier.status === 'Under Review'
                      ? 'bg-[#FFF7ED] dark:bg-[#7C2D12]/40 text-[#C2410C] dark:text-[#FB923C] border border-[#FED7AA] dark:border-[#9A3412]'
                      : 'bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]'
                  }`}
                >
                  {supplier.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-[#475569] dark:text-[#A7AAA8] pt-2 border-t border-[#E2E8F0] dark:border-[#2A3036]">
                <div className="flex items-center gap-1.5 truncate">
                  <Mail className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                  <span className="truncate">{supplier.email}</span>
                </div>
                <div className="flex items-center gap-1.5 truncate">
                  <Phone className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                  <span className="truncate">{supplier.phone}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <div className="flex items-center gap-1 text-[#64748B] dark:text-[#A7AAA8]">
                  <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Lead Time: <strong className="text-[#0F172A] dark:text-[#F5F3EE]">{supplier.leadTimeDays} days</strong></span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(supplier)}
                    className="p-1.5 rounded text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D]"
                    title="Edit Supplier"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteCandidateId(supplier.id)}
                    className="p-1.5 rounded text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10"
                    title="Delete Supplier"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-2 py-12 text-center text-xs text-[#64748B] dark:text-[#A7AAA8] space-y-2 bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] rounded-xl">
            <Truck className="w-8 h-8 text-[#64748B] dark:text-[#A7AAA8] mx-auto opacity-40" />
            <div>No suppliers found matching your query.</div>
          </div>
        )}
      </div>

      {/* Add / Edit Supplier Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl p-6 space-y-4 my-auto text-[#0F172A] dark:text-[#F5F3EE]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  {editingSupplier ? 'Edit Supplier' : 'Register New Supplier'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Display Ltd"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Primary Contact Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rohan Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="contact@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Phone</label>
                    <input
                      type="text"
                      placeholder="+91 98000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Lead Time (Days)</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.leadTimeDays}
                      onChange={(e) => setFormData({ ...formData, leadTimeDays: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value as Supplier['status'] })
                      }
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    >
                      <option value="Active">Active</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Categories Supplied</label>
                  <input
                    type="text"
                    placeholder="Displays, Hardware, Cables"
                    value={formData.productsSupplied}
                    onChange={(e) => setFormData({ ...formData, productsSupplied: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#2A3036]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-1/2 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2 rounded-lg text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm"
                  >
                    {editingSupplier ? 'Save Supplier' : 'Add Supplier'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteCandidateId && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
            onClick={() => setDeleteCandidateId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] p-6 space-y-4 shadow-2xl text-[#0F172A] dark:text-[#F5F3EE]"
            >
              <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Remove Supplier?</h3>
              <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
                Are you sure you want to remove this supplier from your directory?
              </p>
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteCandidateId(null)}
                  className="w-1/2 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (deleteCandidateId) onDeleteSupplier(deleteCandidateId);
                    setDeleteCandidateId(null);
                  }}
                  className="w-1/2 py-2 rounded-lg text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C]"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
