'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { PresetGrid } from '@/components/StylePicker/PresetGrid';
import { FORMAT_OPTIONS, DURATION_OPTIONS, getPreset } from '@/constants/presets';
import { MESSAGES } from '@/constants/config';
import type { PresetId, AspectRatio } from '@/types';
import { cn } from '@/lib/utils';

export default function CustomizePage() {
  const [selectedPreset, setSelectedPreset] = useState<PresetId>('melancholy');
  const [selectedFormat, setSelectedFormat] = useState<AspectRatio>('9:16');
  const [selectedDuration, setSelectedDuration] = useState(60);

  const currentPreset = getPreset(selectedPreset);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-6 px-6 border-b border-border">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            <span>Назад</span>
          </Link>

          <h1 className="font-display font-semibold text-xl">
            {MESSAGES.customize.title}
          </h1>

          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Preset Selection */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-display-sm font-display mb-2">
              {MESSAGES.customize.presetLabel}
            </h2>
            <p className="text-text-secondary mb-6">
              Выберите настроение для вашего видео
            </p>

            <PresetGrid
              selectedPreset={selectedPreset}
              onSelectPreset={setSelectedPreset}
            />

            {/* Selected preset info */}
            <motion.div
              key={selectedPreset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 rounded-xl bg-bg-surface border border-border"
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: currentPreset.color }}
                />
                <span className="font-medium">{currentPreset.name}</span>
              </div>
              <p className="text-body-sm text-text-muted">
                {currentPreset.description}
              </p>
            </motion.div>
          </motion.section>

          {/* Format Selection */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-display-sm font-display mb-2">
              {MESSAGES.customize.formatLabel}
            </h2>
            <p className="text-text-secondary mb-6">
              Выберите соотношение сторон под платформу
            </p>

            <div className="grid grid-cols-3 gap-4">
              {FORMAT_OPTIONS.map((format) => (
                <button
                  key={format.id}
                  className={cn(
                    'p-4 rounded-xl border-2 transition-all duration-200',
                    'flex flex-col items-center gap-3',
                    selectedFormat === format.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-bg-surface hover:border-border-focus'
                  )}
                  onClick={() => setSelectedFormat(format.id)}
                >
                  {/* Aspect ratio preview */}
                  <div
                    className={cn(
                      'bg-bg-elevated rounded-lg',
                      format.id === '9:16' && 'w-8 h-14',
                      format.id === '1:1' && 'w-12 h-12',
                      format.id === '16:9' && 'w-16 h-9'
                    )}
                  />
                  <div className="text-center">
                    <p className="font-medium text-body-sm">{format.name}</p>
                    <p className="text-caption text-text-muted">
                      {format.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.section>

          {/* Duration Selection */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-display-sm font-display mb-2">
              {MESSAGES.customize.durationLabel}
            </h2>
            <p className="text-text-secondary mb-6">
              Выберите длительность ролика
            </p>

            <div className="flex flex-wrap gap-3">
              {DURATION_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  className={cn(
                    'px-4 py-3 rounded-xl border-2 transition-all duration-200',
                    selectedDuration === option.value
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-bg-surface hover:border-border-focus'
                  )}
                  onClick={() => setSelectedDuration(option.value)}
                >
                  <p className="font-medium">{option.label}</p>
                  <p className="text-caption text-text-muted">
                    {option.description}
                  </p>
                </button>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Fixed Bottom Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg via-bg to-transparent"
      >
        <div className="max-w-4xl mx-auto">
          <div className="card flex items-center justify-between">
            <div>
              <p className="font-medium">{currentPreset.name}</p>
              <p className="text-body-sm text-text-muted">
                {selectedDuration} сек • {FORMAT_OPTIONS.find(f => f.id === selectedFormat)?.name}
              </p>
            </div>

            <Button href="/generate" size="lg">
              Создать видео
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ============================================
// Icons
// ============================================

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
      />
    </svg>
  );
}
