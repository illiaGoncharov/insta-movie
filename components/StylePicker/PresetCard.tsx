'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { StylePreset } from '@/types';

// ============================================
// Типы
// ============================================

interface PresetCardProps {
  preset: StylePreset;
  isSelected: boolean;
  onSelect: () => void;
  className?: string;
}

// ============================================
// Компонент
// ============================================

export function PresetCard({
  preset,
  isSelected,
  onSelect,
  className,
}: PresetCardProps) {
  return (
    <motion.button
      className={cn(
        'relative w-full text-left',
        'rounded-2xl overflow-hidden',
        'border-2 transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
        isSelected
          ? 'border-primary bg-primary/10'
          : 'border-border bg-bg-surface hover:border-border-focus hover:bg-bg-elevated',
        className
      )}
      onClick={onSelect}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Preview Image Placeholder */}
      <div
        className="aspect-video w-full bg-bg-elevated relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${preset.color}20, ${preset.color}05)`,
        }}
      >
        {/* Decorative elements mimicking the style */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-24 h-24 opacity-30"
            viewBox="0 0 100 100"
            fill="none"
            stroke={preset.color}
            strokeWidth="0.5"
          >
            {/* Minimalist figure sketch */}
            <path
              d="M50 20 Q60 30 55 50 Q50 70 45 80"
              strokeLinecap="round"
            />
            <circle cx="50" cy="15" r="5" />
            <path
              d="M45 40 Q30 45 25 55"
              strokeLinecap="round"
            />
            <path
              d="M55 40 Q70 45 75 55"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Selected checkmark */}
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
          >
            <CheckIcon className="w-4 h-4 text-white" />
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          {/* Color dot */}
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: preset.color }}
          />
          <h3 className="font-medium text-body-md">{preset.name}</h3>
        </div>
        <p className="text-body-sm text-text-muted line-clamp-2">
          {preset.description}
        </p>
      </div>

      {/* Selection ring animation */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ boxShadow: '0 0 0 0 rgba(99, 102, 241, 0.4)' }}
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(99, 102, 241, 0.4)',
              '0 0 0 4px rgba(99, 102, 241, 0)',
            ],
          }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
}

// ============================================
// Helper Icons
// ============================================

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
