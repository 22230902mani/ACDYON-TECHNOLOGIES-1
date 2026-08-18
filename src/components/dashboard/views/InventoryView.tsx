import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  Boxes,
  X
} from 'lucide-react';
import type { DashboardProduct } from '../../../types/dashboard';

interface InventoryViewProps {
  products: DashboardProduct[];
  onAddProduct: (product: Omit<DashboardProduct, 'id' | 'status' | 'lastRestocked' | 'velocity'>) => void;
  onUpdateProduct: (id: string, updates: Partial<DashboardProduct>) => void;
  onDeleteProduct: (id: string) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  isAddModalOpen,
  setIsAddModalOpen
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [editingProduct, setEditingProduct] = useState<DashboardProduct | null>(null);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Hardware',
    price: '',
    quantity: '',
    minThreshold: '',
    supplier: '',
    location: 'Warehouse A'
  });
  const [formError, setFormError] = useState('');

  const categories = ['All', 'Displays', 'Accessories', 'Hardware', 'Audio', 'Furniture', 'Cables', 'Electronics'];

  const openAddModal = () => {
    setFormData({
      name: '',
      sku: `SKU-${Math.floor(100 + Math.random() * 900)}`,
      category: 'Hardware',
      price: '',
      quantity: '',
      minThreshold: '10',
      supplier: '',
      location: 'Warehouse A'
    });
    setFormError('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (p: DashboardProduct) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      sku: p.sku,
      category: p.category,
      price: p.price.toString(),
      quantity: p.quantity.toString(),
      minThreshold: p.minThreshold.toString(),
      supplier: p.supplier,
      location: p.location
    });
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price || !formData.quantity) {
      setFormError('Please fill out all required fields.');
      return;
    }

    const price = parseFloat(formData.price);
    const quantity = parseInt(formData.quantity, 10);
    const minThreshold = parseInt(formData.minThreshold, 10) || 10;

    if (isNaN(price) || price < 0 || isNaN(quantity) || quantity < 0) {
      setFormError('Price and Quantity must be valid numbers.');
      return;
    }

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, {
        name: formData.name.trim(),
        sku: formData.sku.trim(),
        category: formData.category,
        price,
        quantity,
        minThreshold,
        supplier: formData.supplier.trim() || 'General Supplier',
        location: formData.location
      });
      setEditingProduct(null);
    } else {
      onAddProduct({
        name: formData.name.trim(),
        sku: formData.sku.trim(),
        category: formData.category,
        price,
        quantity,
        minThreshold,
        supplier: formData.supplier.trim() || 'General Supplier',
        location: formData.location
      });
      setIsAddModalOpen(false);
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.supplier.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesLow = onlyLowStock ? p.status === 'low_stock' || p.status === 'critical' : true;
    return matchesSearch && matchesCat && matchesLow;
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              Inventory Management
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#F1F5F9] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] border border-[#E2E8F0] dark:border-[#2A3036]">
              {products.length} Products
            </span>
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
            Track real-time stock balances, wholesale prices, and reorder safety thresholds.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#A7AAA8]" />
            <input
              type="text"
              placeholder="Search by product name, SKU, or supplier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] placeholder-[#64748B] dark:placeholder-[#A7AAA8]/60 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
            />
          </div>

          {/* Low Stock Toggle */}
          <button
            type="button"
            onClick={() => setOnlyLowStock(!onlyLowStock)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-2 shrink-0 ${
              onlyLowStock
                ? 'bg-[#FFF7ED] dark:bg-[#7C2D12]/40 border-[#FED7AA] dark:border-[#9A3412] text-[#C2410C] dark:text-[#FB923C]'
                : 'bg-white dark:bg-[#12161A] border-[#CBD5E1] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Low Stock Only ({products.filter((p) => p.status !== 'in_stock').length})</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-0.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0F172A] dark:bg-[#F97316] text-white font-semibold'
                  : 'bg-[#F8FAFC] dark:bg-[#12161A] text-[#475569] dark:text-[#A7AAA8] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] border border-[#E2E8F0] dark:border-[#2A3036]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Inventory Table */}
      <div className="rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8] font-bold bg-[#F8FAFC] dark:bg-[#12161A]">
                <th className="py-3.5 px-4">Product Details</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Stock Level</th>
                <th className="py-3.5 px-4">Unit Price</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#2A3036]">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, idx) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                    className="hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]/50 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{product.name}</div>
                      <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Supplier: {product.supplier}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {product.sku}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] text-[#475569] dark:text-[#A7AAA8] font-medium text-[11px]">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#0F172A] dark:text-[#F5F3EE]">{product.quantity} units</div>
                      <div className="text-[10px] text-[#64748B] dark:text-[#A7AAA8]">Min: {product.minThreshold}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#0F172A] dark:text-[#F5F3EE] font-mono">
                      ₹{product.price.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4">
                      {product.status === 'in_stock' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F0FDF4] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#BBF7D0] dark:border-[#065F46]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]"></span>
                          In Stock
                        </span>
                      )}
                      {product.status === 'low_stock' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF7ED] dark:bg-[#7C2D12]/40 text-[#C2410C] dark:text-[#FB923C] border border-[#FED7AA] dark:border-[#9A3412]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]"></span>
                          Low Stock
                        </span>
                      )}
                      {product.status === 'critical' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#B91C1C] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]"></span>
                          Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="p-1.5 rounded text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteCandidateId(product.id)}
                          className="p-1.5 rounded text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-[#64748B] dark:text-[#A7AAA8] space-y-3">
                    <Boxes className="w-8 h-8 text-[#64748B] dark:text-[#A7AAA8] mx-auto opacity-40" />
                    <div>No inventory products found matching your search.</div>
                    <button
                      type="button"
                      onClick={openAddModal}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C]"
                    >
                      Add Product Now
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {(isAddModalOpen || editingProduct) && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
            onClick={() => {
              setIsAddModalOpen(false);
              setEditingProduct(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-2xl p-6 space-y-4 my-auto text-[#0F172A] dark:text-[#F5F3EE]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#2A3036]">
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">
                  {editingProduct ? 'Edit Catalog Product' : 'Add New Inventory Item'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingProduct(null);
                  }}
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
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Product Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ergonomic Office Desk"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">SKU Code</label>
                    <input
                      type="text"
                      placeholder="SKU-XXX-001"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    >
                      {categories.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Price (₹) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="any"
                      placeholder="2999"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Quantity *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      placeholder="20"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Min Buffer</label>
                    <input
                      type="number"
                      min="0"
                      placeholder="10"
                      value={formData.minThreshold}
                      onChange={(e) => setFormData({ ...formData, minThreshold: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] font-mono focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Supplier Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Electronics Ltd"
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#2A3036]">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddModalOpen(false);
                      setEditingProduct(null);
                    }}
                    className="w-1/2 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] border border-[#CBD5E1] dark:border-[#2A3036] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2 rounded-lg text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm"
                  >
                    {editingProduct ? 'Save Changes' : 'Create Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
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
              <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE]">Delete Product?</h3>
              <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
                Are you sure you want to delete this SKU? This will remove it from your inventory records.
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
                    if (deleteCandidateId) onDeleteProduct(deleteCandidateId);
                    setDeleteCandidateId(null);
                  }}
                  className="w-1/2 py-2 rounded-lg text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm"
                >
                  Delete Item
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
