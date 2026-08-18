import React from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  AlertTriangle,
  CheckCircle2,
  Info,
  Clock,
  CheckCheck,
  Trash2
} from 'lucide-react';
import type { NotificationItem } from '../../../types/dashboard';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'alert':
        return (
          <div className="p-2 rounded-lg bg-[#FEF2F2] dark:bg-[#7F1D1D]/30 border border-[#FECACA] dark:border-[#991B1B] text-[#DC2626] dark:text-[#F87171]">
            <AlertTriangle className="w-4 h-4" />
          </div>
        );
      case 'warning':
        return (
          <div className="p-2 rounded-lg bg-[#FFF7ED] dark:bg-[#7C2D12]/30 border border-[#FED7AA] dark:border-[#9A3412] text-[#F97316] dark:text-[#FB923C]">
            <AlertTriangle className="w-4 h-4" />
          </div>
        );
      case 'success':
        return (
          <div className="p-2 rounded-lg bg-[#F0FDF4] dark:bg-[#064E3B]/30 border border-[#BBF7D0] dark:border-[#065F46] text-[#16A34A] dark:text-[#4ADE80]">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        );
      case 'info':
      default:
        return (
          <div className="p-2 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#BFDBFE] dark:border-[#334155] text-[#2563EB] dark:text-[#60A5FA]">
            <Info className="w-4 h-4" />
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">
              System Notifications
            </h2>
            {unreadCount > 0 && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#DC2626] dark:text-[#F87171] border border-[#FECACA] dark:border-[#991B1B]">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
            Automated alerts for safety stock thresholds, new orders, and batch dispatches.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllAsRead}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors flex items-center gap-1.5"
            >
              <CheckCheck className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
              <span>Mark All Read</span>
            </button>
          )}

          {notifications.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#DC2626] dark:text-[#F87171] hover:bg-[#FEF2F2] dark:hover:bg-[#FEF2F2]/10 border border-[#FECACA] dark:border-[#991B1B] transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm divide-y divide-[#E2E8F0] dark:divide-[#2A3036] overflow-hidden">
        {notifications.length > 0 ? (
          notifications.map((notif, idx) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
              onClick={() => {
                if (!notif.read) onMarkAsRead(notif.id);
              }}
              className={`p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                notif.read
                  ? 'hover:bg-[#F8FAFC] dark:hover:bg-[#20262D]/40 opacity-80'
                  : 'bg-[#F8FAFC]/50 dark:bg-[#12161A] hover:bg-[#F1F5F9] dark:hover:bg-[#20262D]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {getIcon(notif.type)}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-xs sm:text-sm text-[#0F172A] dark:text-[#F5F3EE]">
                      {notif.title}
                    </h4>
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#A7AAA8] leading-relaxed">
                    {notif.message}
                  </p>
                  <div className="flex items-center gap-1 text-[11px] text-[#64748B] dark:text-[#94A3B8] pt-1">
                    <Clock className="w-3 h-3" />
                    <span>{notif.time}</span>
                  </div>
                </div>
              </div>

              {!notif.read && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMarkAsRead(notif.id);
                  }}
                  className="px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] dark:text-[#F97316] bg-[#EFF6FF] dark:bg-[#12161A] border border-[#BFDBFE] dark:border-[#2A3036] rounded-md hover:bg-[#DBEAFE] dark:hover:bg-[#20262D] shrink-0"
                >
                  Mark read
                </button>
              )}
            </motion.div>
          ))
        ) : (
          <div className="py-16 text-center text-xs text-[#64748B] dark:text-[#A7AAA8] space-y-3">
            <Bell className="w-8 h-8 text-[#64748B] dark:text-[#A7AAA8] mx-auto opacity-40" />
            <p>No notifications yet. You're completely up to date!</p>
          </div>
        )}
      </div>
    </div>
  );
};
