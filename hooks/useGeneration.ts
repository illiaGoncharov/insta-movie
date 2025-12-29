'use client';

import { useState, useCallback, useRef } from 'react';
import type {
  GenerationConfig,
  GenerationProgress,
  GenerationResult,
  GenerationStage,
  PhotoItem,
} from '@/types';

interface UseGenerationReturn {
  progress: GenerationProgress | null;
  result: GenerationResult | null;
  isGenerating: boolean;
  error: string | null;
  startGeneration: (photos: PhotoItem[], config: GenerationConfig) => Promise<void>;
  cancelGeneration: () => void;
  reset: () => void;
}

const INITIAL_PROGRESS: GenerationProgress = {
  stage: 'preparing',
  progress: 0,
  currentStep: 'Подготовка...',
  completedPhotos: 0,
  totalPhotos: 0,
  previewUrls: [],
};

export function useGeneration(): UseGenerationReturn {
  const [progress, setProgress] = useState<GenerationProgress | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const updateProgress = useCallback(
    (updates: Partial<GenerationProgress>) => {
      setProgress((prev) => (prev ? { ...prev, ...updates } : null));
    },
    []
  );

  const startGeneration = useCallback(
    async (photos: PhotoItem[], config: GenerationConfig) => {
      setIsGenerating(true);
      setError(null);
      abortControllerRef.current = new AbortController();

      setProgress({
        ...INITIAL_PROGRESS,
        totalPhotos: photos.length,
      });

      try {
        // 1. Подготовка
        updateProgress({
          stage: 'preparing',
          currentStep: 'Оптимизация изображений...',
        });

        // TODO: Загрузить изображения на сервер/storage
        await simulateDelay(1000);

        // 2. Стилизация
        updateProgress({
          stage: 'stylizing',
          currentStep: 'Стилизация фотографий...',
        });

        const stylizedUrls: string[] = [];
        for (let i = 0; i < photos.length; i++) {
          if (abortControllerRef.current?.signal.aborted) {
            throw new Error('Cancelled');
          }

          // TODO: Реальный вызов API стилизации
          const response = await fetch('/api/stylize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              imageUrl: photos[i].preview,
              preset: config.preset,
            }),
            signal: abortControllerRef.current?.signal,
          });

          if (!response.ok) {
            console.warn(`Failed to stylize photo ${i + 1}`);
            continue;
          }

          const data = await response.json();
          if (data.success && data.data?.imageUrl) {
            stylizedUrls.push(data.data.imageUrl);
          }

          updateProgress({
            completedPhotos: i + 1,
            progress: ((i + 1) / photos.length) * 100,
            previewUrls: [...stylizedUrls],
          });
        }

        // 3. Анимация
        updateProgress({
          stage: 'animating',
          currentStep: 'Создание анимации...',
          progress: 0,
        });

        // TODO: Реальная анимация
        await simulateDelay(2000);

        // 4. Музыка (параллельно или последовательно)
        updateProgress({
          stage: 'generating-music',
          currentStep: 'Генерация музыки...',
          progress: 50,
        });

        const musicResponse = await fetch('/api/music', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            preset: config.preset,
            duration: config.duration,
            photoCount: photos.length,
          }),
          signal: abortControllerRef.current?.signal,
        });

        let audioUrl = '';
        if (musicResponse.ok) {
          const musicData = await musicResponse.json();
          if (musicData.success) {
            audioUrl = musicData.data.audioUrl;
          }
        }

        // 5. Сборка
        updateProgress({
          stage: 'assembling',
          currentStep: 'Сборка видео...',
          progress: 80,
        });

        // TODO: Реальная сборка
        await simulateDelay(1500);

        // Готово
        updateProgress({
          stage: 'complete',
          currentStep: 'Готово!',
          progress: 100,
        });

        // Результат
        setResult({
          id: `gen-${Date.now()}`,
          videoUrl: '/demo-video.mp4',
          downloadUrl: '/api/download/demo',
          thumbnailUrl: '/demo-thumbnail.jpg',
          duration: config.duration,
          size: 15 * 1024 * 1024,
          createdAt: new Date(),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          config,
        });
      } catch (err) {
        if (err instanceof Error && err.message === 'Cancelled') {
          setError('Генерация отменена');
        } else {
          setError(
            err instanceof Error ? err.message : 'Произошла ошибка при генерации'
          );
          updateProgress({
            stage: 'error',
            currentStep: 'Ошибка',
          });
        }
      } finally {
        setIsGenerating(false);
        abortControllerRef.current = null;
      }
    },
    [updateProgress]
  );

  const cancelGeneration = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsGenerating(false);
    setProgress(null);
  }, []);

  const reset = useCallback(() => {
    setProgress(null);
    setResult(null);
    setError(null);
    setIsGenerating(false);
  }, []);

  return {
    progress,
    result,
    isGenerating,
    error,
    startGeneration,
    cancelGeneration,
    reset,
  };
}

// Хелпер для симуляции задержки
function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
