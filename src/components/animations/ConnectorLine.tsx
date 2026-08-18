import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ConnectorLineProps {
  color?: string;
  direction?: 'horizontal' | 'vertical';
  className?: string;
  label?: string;
  isActive?: boolean;
}

export const ConnectorLine: React.FC<ConnectorLineProps> = ({
  color = '#F97316',
  direction = 'horizontal',
  className = '',
  label,
  isActive = true
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (direction === 'horizontal') {
    return (
      <div className={`hidden md:flex items-center gap-2 ${className}`}>
        <svg
          viewBox="0 0 120 20"
          className="w-24 h-5 overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Animated Base Line */}
          <motion.path
            d="M0 10 H110"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isActive ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
          />

          {/* Glowing Animated Target Endpoint */}
          <motion.circle
            cx="110"
            cy="10"
            r="4"
            fill={color}
            initial={{ scale: 0 }}
            animate={isActive ? { scale: [1, 1.3, 1] } : { scale: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </svg>

        {label && (
          <span
            className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/20 shrink-0"
          >
            {label}
          </span>
        )}
      </div>
    );
  }

  // Vertical Connector (for mobile & timelines)
  return (
    <div className={`flex flex-col items-center my-2 ${className}`}>
      <svg
        viewBox="0 0 20 60"
        className="w-5 h-12 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M10 0 V50"
          stroke={color}
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isActive ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        />
        <motion.circle
          cx="10"
          cy="50"
          r="4"
          fill={color}
          initial={{ scale: 0 }}
          animate={isActive ? { scale: [1, 1.3, 1] } : { scale: 0 }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </svg>
      {label && (
        <span
          className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FFF7ED] dark:bg-[#F97316]/10 text-[#F97316] border border-[#FED7AA] dark:border-[#F97316]/20"
        >
          {label}
        </span>
      )}
    </div>
  );
};
