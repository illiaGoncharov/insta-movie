'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { CircularProgress, StepProgress } from '@/components/ui/Progress';
import { MESSAGES } from '@/constants/config';
import type { GenerationStage } from '@/types';
import { cn } from '@/lib/utils';
import { formatTimeRemaining } from '@/lib/utils';

// ============================================
// Типы
// ============================================

interface GenerationStep {
  id: GenerationStage;
  label: string;
  description?: string;
}

const GENERATION_STEPS: GenerationStep[] = [
  { id: 'preparing', label: 'Подготовка', description: 'Оптимизация изображений' },
  { id: 'stylizing', label: 'Стилизация', description: 'Трансформация в арт-стиль' },
  { id: 'animating', label: 'Анимация', description: 'Создание переходов' },
  { id: 'generating-music', label: 'Музыка', description: 'Генерация уникального трека' },
  { id: 'assembling', label: 'Сборка', description: 'Финальный монтаж' },
];

// ============================================
// Компонент
// ============================================

export default function GeneratePage() {
  const router = useRouter();
  const [currentStage, setCurrentStage] = useState<GenerationStage>('preparing');
  const [progress, setProgress] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(120); // секунды
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  // Симуляция прогресса (в реальности — данные от API)
  useEffect(() => {
    const stages: GenerationStage[] = [
      'preparing',
      'stylizing',
      'animating',
      'generating-music',
      'assembling',
      'complete',
    ];

    let stageIndex = 0;
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += Math.random() * 5 + 2;

      if (currentProgress >= 100) {
        currentProgress = 0;
        stageIndex++;

        if (stageIndex >= stages.length - 1) {
          clearInterval(interval);
          // Переход на страницу результата
          setTimeout(() => {
            router.push('/result');
          }, 500);
          return;
        }

        setCurrentStage(stages[stageIndex]);
      }

      setProgress(Math.min(currentProgress, 100));
      setEstimatedTime((prev) => Math.max(0, prev - 1));

      // Симуляция появления превью
      if (stageIndex === 1 && currentProgress > 30 && previewUrls.length < 3) {
        setPreviewUrls((prev) => [...prev, `/api/placeholder?i=${prev.length}`]);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [router, previewUrls.length]);

  const currentStepIndex = GENERATION_STEPS.findIndex((s) => s.id === currentStage);
  const overallProgress =
    ((currentStepIndex + progress / 100) / GENERATION_STEPS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Main Progress Circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <CircularProgress
            value={overallProgress}
            size={160}
            strokeWidth={8}
          />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-display-md font-display mb-2">
            {MESSAGES.generation.title}
          </h1>
          <p className="text-body-lg text-text-secondary mb-8">
            {MESSAGES.generation.subtitle}
          </p>
        </motion.div>

        {/* Current Stage */}
        <motion.div
          key={currentStage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 rounded-xl bg-bg-surface border border-border"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <motion.div
              className="w-3 h-3 rounded-full bg-primary"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="font-medium">
              {MESSAGES.generation.stages[currentStage]}
            </span>
          </div>
          {estimatedTime > 0 && (
            <p className="text-body-sm text-text-muted">
              Осталось примерно {formatTimeRemaining(estimatedTime)}
            </p>
          )}
        </motion.div>

        {/* Step Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-left"
        >
          <StepProgress
            steps={GENERATION_STEPS.map((s) => ({
              id: s.id,
              label: s.label,
              description: s.description,
            }))}
            currentStep={currentStepIndex}
          />
        </motion.div>

        {/* Preview Thumbnails */}
        {previewUrls.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <p className="text-body-sm text-text-muted mb-3">
              Готовые кадры
            </p>
            <div className="flex justify-center gap-2">
              {previewUrls.map((url, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="w-16 h-16 rounded-lg bg-bg-elevated overflow-hidden"
                >
                  <div
                    className={cn(
                      'w-full h-full',
                      'bg-gradient-to-br from-primary/20 to-primary/5'
                    )}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Fun facts / tips while waiting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-body-sm text-text-muted"
        >
          <p>💡 Каждый ролик уникален благодаря AI-генерации</p>
        </motion.div>
      </div>
    </div>
  );
}
