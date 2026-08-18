import React, { useState } from 'react';
import {
  Bell,
  RotateCcw,
  CheckCircle2,
  Database,
  Moon,
  Sun
} from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';

interface SettingsViewProps {
  onResetData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onResetData }) => {
  const { theme, setTheme } = useTheme();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [orderDispatches, setOrderDispatches] = useState(true);
  const [resetFeedback, setResetFeedback] = useState(false);

  const handleReset = () => {
    onResetData();
    setResetFeedback(true);
    setTimeout(() => setResetFeedback(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header Bar */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm">
        <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F5F3EE]">Workspace Settings</h2>
        <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-1">
          Configure interface theme mode, notification triggers, and workspace demo data.
        </p>
      </div>

      {resetFeedback && (
        <div className="p-4 rounded-xl bg-[#F0FDF4] dark:bg-[#22C55E]/10 border border-[#BBF7D0] dark:border-[#22C55E]/20 text-[#15803D] dark:text-[#22C55E] text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E]" />
          <span>Demo dataset reset to initial fresh state successfully!</span>
        </div>
      )}

      {/* Theme Selection Section */}
      <div className="p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-2">
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-[#F97316]" />
              ) : (
                <Sun className="w-4 h-4 text-[#F97316]" />
              )}
              <span>Interface Appearance & Theme</span>
            </h3>
            <p className="text-xs text-[#64748B] dark:text-[#A7AAA8] mt-0.5">
              Switch between Light Mode and Dark Obsidian Mode anytime.
            </p>
          </div>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#12161A] text-[#2563EB] dark:text-[#F97316] border border-[#BFDBFE] dark:border-[#2A3036]">
            Active: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Light Mode Option */}
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
              theme === 'light'
                ? 'bg-[#FFF7ED] border-[#F97316] ring-1 ring-[#F97316]'
                : 'bg-[#F8FAFC] dark:bg-[#12161A] border-[#E2E8F0] dark:border-[#2A3036] hover:border-slate-300'
            }`}
          >
            <div className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] shrink-0">
              <Sun className="w-5 h-5 text-[#F97316]" />
            </div>
            <div>
              <div className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-1.5">
                <span>Clean Light Mode</span>
                {theme === 'light' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]"></span>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] mt-0.5">
                Warm white backgrounds, dark navy typography & solid orange actions.
              </p>
            </div>
          </button>

          {/* Dark Mode Option */}
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
              theme === 'dark'
                ? 'bg-[#181D22] border-[#F97316] ring-1 ring-[#F97316]'
                : 'bg-[#F8FAFC] dark:bg-[#12161A] border-[#E2E8F0] dark:border-[#2A3036] hover:border-slate-300'
            }`}
          >
            <div className="p-2 rounded-lg bg-[#0F172A] border border-slate-800 text-white shrink-0">
              <Moon className="w-5 h-5 text-[#F97316]" />
            </div>
            <div>
              <div className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-1.5">
                <span>Obsidian Dark Mode</span>
                {theme === 'dark' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]"></span>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-[#A7AAA8] mt-0.5">
                Deep obsidian canvas, graphite cards & glowing indicators.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4">
        <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#F97316]" />
          <span>Notification & Alert Preferences</span>
        </h3>
        <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
          Choose the automated triggers that dispatch urgent in-app notifications.
        </p>

        <div className="space-y-3 pt-1">
          <label className="flex items-center justify-between p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] cursor-pointer hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors">
            <div>
              <div className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE]">Critical Low-Stock Warnings</div>
              <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Notify when SKU balances breach safety thresholds</div>
            </div>
            <input
              type="checkbox"
              checked={lowStockAlerts}
              onChange={(e) => setLowStockAlerts(e.target.checked)}
              className="w-4 h-4 accent-[#F97316] rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] cursor-pointer hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors">
            <div>
              <div className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE]">New Outbound Order Alerts</div>
              <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Trigger alert when a new customer purchase order is logged</div>
            </div>
            <input
              type="checkbox"
              checked={orderDispatches}
              onChange={(e) => setOrderDispatches(e.target.checked)}
              className="w-4 h-4 accent-[#F97316] rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-[#12161A] border border-[#E2E8F0] dark:border-[#2A3036] cursor-pointer hover:bg-[#F1F5F9] dark:hover:bg-[#20262D] transition-colors">
            <div>
              <div className="font-bold text-xs text-[#0F172A] dark:text-[#F5F3EE]">Daily Stock Summary Report</div>
              <div className="text-[11px] text-[#64748B] dark:text-[#A7AAA8]">Receive end-of-day valuation and velocity insights</div>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 accent-[#F97316] rounded"
            />
          </label>
        </div>
      </div>

      {/* Demo Management / Reset */}
      <div className="p-6 rounded-xl bg-white dark:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] shadow-sm space-y-4">
        <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F5F3EE] flex items-center gap-2">
          <Database className="w-4 h-4 text-[#2563EB]" />
          <span>Workspace Data Management</span>
        </h3>
        <p className="text-xs text-[#64748B] dark:text-[#A7AAA8]">
          Reset your isolated user workspace to the initial fresh demo dataset (restores default SKUs, orders, and suppliers).
        </p>

        <div className="pt-1">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-[#F5F3EE] bg-white dark:bg-[#12161A] hover:bg-[#F8FAFC] dark:hover:bg-[#20262D] border border-[#CBD5E1] dark:border-[#2A3036] transition-colors flex items-center gap-2 shadow-xs"
          >
            <RotateCcw className="w-4 h-4 text-[#F97316]" />
            <span>Reset Demo Workspace Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
