'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { STYLE_PRESETS } from '@/constants/presets';
import type { PresetId } from '@/types';
import { PresetCard } from './PresetCard';

// ============================================
// Типы
// ============================================

interface PresetGridProps {
  selectedPreset: PresetId;
  onSelectPreset: (preset: PresetId) => void;
  className?: string;
}

// ============================================
// Компонент
// ============================================

export function PresetGrid({
  selectedPreset,
  onSelectPreset,
  className,
}: PresetGridProps) {
  const presets = Object.values(STYLE_PRESETS);

  return (
    <div
      className={cn(
        'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4',
        className
      )}
    >
      {presets.map((preset, index) => (
        <motion.div
          key={preset.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * 0.1,
            type: 'spring',
            stiffness: 200,
            damping: 20,
          }}
        >
          <PresetCard
            preset={preset}
            isSelected={selectedPreset === preset.id}
            onSelect={() => onSelectPreset(preset.id)}
          />
        </motion.div>
      ))}
    </div>
  );
}

// ============================================
// Compact version (horizontal scroll)
// ============================================

interface PresetScrollProps {
  selectedPreset: PresetId;
  onSelectPreset: (preset: PresetId) => void;
  className?: string;
}

export function PresetScroll({
  selectedPreset,
  onSelectPreset,
  className,
}: PresetScrollProps) {
  const presets = Object.values(STYLE_PRESETS);

  return (
    <div
      className={cn(
        'flex gap-3 overflow-x-auto scrollbar-hide -mx-6 px-6',
        className
      )}
    >
      {presets.map((preset) => (
        <motion.button
          key={preset.id}
          className={cn(
            'flex-shrink-0 px-4 py-2 rounded-full',
            'border transition-all duration-200',
            'whitespace-nowrap',
            selectedPreset === preset.id
              ? 'border-primary bg-primary/20 text-primary'
              : 'border-border bg-bg-surface hover:border-border-focus text-text-secondary hover:text-text-primary'
          )}
          onClick={() => onSelectPreset(preset.id)}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: preset.color }}
            />
            {preset.name}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
