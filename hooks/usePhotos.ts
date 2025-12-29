'use client';

import { useState, useCallback } from 'react';
import type { PhotoItem } from '@/types';
import { generateId, createImagePreview, reorderArray } from '@/lib/utils';
import { LIMITS } from '@/constants/presets';

interface UsePhotosReturn {
  photos: PhotoItem[];
  isLoading: boolean;
  error: string | null;
  addPhotos: (files: File[]) => Promise<void>;
  removePhoto: (id: string) => void;
  reorderPhotos: (fromIndex: number, toIndex: number) => void;
  clearPhotos: () => void;
  canContinue: boolean;
  isFull: boolean;
}

export function usePhotos(): UsePhotosReturn {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPhotos = useCallback(async (files: File[]) => {
    setIsLoading(true);
    setError(null);

    try {
      // Фильтруем файлы
      const validFiles = files.filter((file) => {
        if (!LIMITS.allowedTypes.includes(file.type)) {
          setError('Неподдерживаемый формат файла');
          return false;
        }
        if (file.size > LIMITS.maxFileSize) {
          setError('Файл слишком большой (макс. 10MB)');
          return false;
        }
        return true;
      });

      // Создаём превью параллельно
      const newPhotos: PhotoItem[] = await Promise.all(
        validFiles.map(async (file, index) => ({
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
    } catch (err) {
      setError('Ошибка при загрузке фотографий');
      console.error('Error adding photos:', err);
    } finally {
      setIsLoading(false);
    }
  }, [photos.length]);

  const removePhoto = useCallback((id: string) => {
    setPhotos((prev) =>
      prev
        .filter((p) => p.id !== id)
        .map((p, i) => ({ ...p, order: i }))
    );
  }, []);

  const reorderPhotos = useCallback((fromIndex: number, toIndex: number) => {
    setPhotos((prev) =>
      reorderArray(prev, fromIndex, toIndex).map((p, i) => ({
        ...p,
        order: i,
      }))
    );
  }, []);

  const clearPhotos = useCallback(() => {
    setPhotos([]);
    setError(null);
  }, []);

  return {
    photos,
    isLoading,
    error,
    addPhotos,
    removePhoto,
    reorderPhotos,
    clearPhotos,
    canContinue: photos.length >= LIMITS.minPhotos,
    isFull: photos.length >= LIMITS.maxPhotos,
  };
}
