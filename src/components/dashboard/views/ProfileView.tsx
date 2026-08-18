import React, { useState } from 'react';
import {
  Mail,
  Calendar,
  ShieldCheck,
  Layers,
  LogOut,
  Edit2,
  CheckCircle2,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { getInitials } from '../../../utils/avatar';

interface ProfileViewProps {
  onSignOut: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onSignOut }) => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) return null;

  const initials = getInitials(user.name);

  const formattedDate = (() => {
    try {
      return new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });
    } catch {
      return 'August 2026';
    }
  })();

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editEmail.trim()) return;

    setIsSubmitting(true);
    try {
      await updateProfile({
        name: editName.trim(),
        email: editEmail.trim()
      });
      setIsEditing(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header Bar */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm">
        <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">User Profile & Identity</h2>
        <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
          Manage your enterprise credentials, workspace role, and security access.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-[#F0FDF4] dark:bg-[#22C55E]/10 border border-[#BBF7D0] dark:border-[#22C55E]/20 text-[#15803D] dark:text-[#22C55E] text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E]" />
          <span>Profile information updated successfully!</span>
        </div>
      )}

      {/* Main Profile Card */}
      <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          {/* Solid Orange Initials Avatar */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#F97316] flex items-center justify-center text-white font-black text-2xl sm:text-3xl shadow-sm">
              {initials}
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#16A34A] border-2 border-white dark:border-[#181D22] flex items-center justify-center text-white shadow-sm"
              title="Active Authenticated Session"
            >
              <UserCheck className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-2xl font-bold text-[#0F172A] dark:text-[#F5F3EE]">{user.name}</h3>
                <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                  <span>{user.email}</span>
                </p>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setEditName(user.name);
                    setEditEmail(user.email);
                    setIsEditing(true);
                  }}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors flex items-center justify-center gap-1.5 w-fit mx-auto sm:mx-0 shadow-xs"
                >
                  <Edit2 className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] dark:bg-[#1E293B] text-[#1D4ED8] dark:text-[#60A5FA] border border-[#BFDBFE] dark:border-[#334155]">
                {user.plan || 'Growth Plan'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F1F5F9] dark:bg-[#12161A] text-[#0F172A] dark:text-[#F5F3EE] border border-[#E2E8F0] dark:border-[#2A3036]">
                {user.role || 'Inventory Director'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F0FDF4] dark:bg-[#064E3B]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#BBF7D0] dark:border-[#065F46]">
                Member since {formattedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {isEditing && (
          <form onSubmit={handleSaveProfile} className="p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-4 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-[#F5F3EE]">
              Update Personal Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F172A] dark:text-[#F5F3EE]">Email Address</label>
                <input
                  type="email"
                  required
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] text-xs text-[#0F172A] dark:text-[#F5F3EE] focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316]"
                />
              </div>
            </div>
            <div className="flex items-center gap-2.5 justify-end pt-1">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#181D22] border border-[#CBD5E1] dark:border-[#2A3036] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-sm"
              >
                {isSubmitting ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </form>
        )}

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
            <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              Account Created
            </span>
            <div className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">{formattedDate}</div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
            <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
              Security Status
            </span>
            <div className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">Active Authenticated</div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] space-y-1">
            <span className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] flex items-center gap-1.5 font-medium">
              <Layers className="w-3.5 h-3.5 text-[#F97316]" />
              Data Storage
            </span>
            <div className="text-sm font-bold text-[#0F172A] dark:text-[#F5F3EE]">User-Scoped Store</div>
          </div>
        </div>

        {/* Sign Out Action */}
        <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#2A3036] flex justify-between items-center">
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
            Need to end your session or switch accounts?
          </p>
          <button
            type="button"
            onClick={onSignOut}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10 border border-[#FECACA] dark:border-[#991B1B] transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
