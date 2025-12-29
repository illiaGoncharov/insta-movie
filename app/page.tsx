'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DropZone } from '@/components/PhotoUpload/DropZone';
import { PhotoGrid } from '@/components/PhotoUpload/PhotoGrid';
import { Button } from '@/components/ui/Button';
import { LIMITS } from '@/constants/presets';
import { MESSAGES } from '@/constants/config';
import type { PhotoItem } from '@/types';
import { generateId, createImagePreview } from '@/lib/utils';

export default function HomePage() {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFilesSelected = useCallback(async (files: File[]) => {
    setIsProcessing(true);

    try {
      const newPhotos: PhotoItem[] = await Promise.all(
        files.map(async (file, index) => ({
          id: generateId(),
          file,
          preview: await createImagePreview(file),
          order: photos.length + index,
          status: 'pending' as const,
        }))
      );

      setPhotos((prev) => {
        const combined = [...prev, ...newPhotos];
        // Ограничиваем максимальное количество
        return combined.slice(0, LIMITS.maxPhotos);
      });
    } finally {
      setIsProcessing(false);
    }
  }, [photos.length]);

  const handleRemovePhoto = useCallback((id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleReorder = useCallback((fromIndex: number, toIndex: number) => {
    setPhotos((prev) => {
      const result = [...prev];
      const [removed] = result.splice(fromIndex, 1);
      result.splice(toIndex, 0, removed);
      return result.map((p, i) => ({ ...p, order: i }));
    });
  }, []);

  const canContinue = photos.length >= LIMITS.minPhotos;
  const isFull = photos.length >= LIMITS.maxPhotos;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-display-lg font-display text-center mb-2">
              <span className="text-gradient">Memoria</span>
            </h1>
            <p className="text-body-lg text-text-secondary text-center">
              Превращаем воспоминания в искусство
            </p>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Заголовок секции */}
            <div className="mb-8 text-center">
              <h2 className="text-display-sm font-display mb-2">
                {MESSAGES.upload.title}
              </h2>
              <p className="text-text-secondary">
                {MESSAGES.upload.hint}
              </p>
            </div>

            {/* Drop Zone */}
            <AnimatePresence mode="wait">
              {!isFull && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <DropZone
                    onFilesSelected={handleFilesSelected}
                    isProcessing={isProcessing}
                    disabled={isFull}
                    className="mb-8"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Photo Grid */}
            {photos.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-body-sm text-text-secondary">
                    {photos.length} из {LIMITS.maxPhotos} фотографий
                  </span>
                  {photos.length > 0 && (
                    <button
                      onClick={() => setPhotos([])}
                      className="text-body-sm text-text-muted hover:text-error transition-colors"
                    >
                      Очистить всё
                    </button>
                  )}
                </div>

                <PhotoGrid
                  photos={photos}
                  onRemove={handleRemovePhoto}
                  onReorder={handleReorder}
                />
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>

      {/* Fixed Bottom Bar */}
      <AnimatePresence>
        {photos.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg via-bg to-transparent"
          >
            <div className="max-w-4xl mx-auto">
              <div className="card flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {canContinue
                      ? 'Готово к стилизации'
                      : `Добавьте ещё ${LIMITS.minPhotos - photos.length} фото`}
                  </p>
                  <p className="text-body-sm text-text-muted">
                    {photos.length} фото выбрано
                  </p>
                </div>

                <Button
                  href="/customize"
                  disabled={!canContinue}
                  size="lg"
                >
                  Продолжить
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
