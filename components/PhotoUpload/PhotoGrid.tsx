'use client';

import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { PhotoItem } from '@/types';
import { PhotoCard } from './PhotoCard';

// ============================================
// Типы
// ============================================

interface PhotoGridProps {
  photos: PhotoItem[];
  onRemove: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  className?: string;
}

// ============================================
// Компонент
// ============================================

export function PhotoGrid({
  photos,
  onRemove,
  onReorder,
  className,
}: PhotoGridProps) {
  const handleReorder = (newOrder: PhotoItem[]) => {
    // Находим изменённые позиции
    const oldIndex = photos.findIndex(
      (p, i) => p.id !== newOrder[i]?.id
    );
    if (oldIndex === -1) return;

    const newIndex = newOrder.findIndex((p) => p.id === photos[oldIndex].id);
    if (newIndex !== -1 && oldIndex !== newIndex) {
      onReorder(oldIndex, newIndex);
    }
  };

  return (
    <Reorder.Group
      axis="x"
      values={photos}
      onReorder={handleReorder}
      className={cn(
        'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3',
        className
      )}
    >
      <AnimatePresence mode="popLayout">
        {photos.map((photo, index) => (
          <Reorder.Item
            key={photo.id}
            value={photo}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
            }}
            whileDrag={{
              scale: 1.05,
              zIndex: 50,
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }}
            className="cursor-grab active:cursor-grabbing"
          >
            <PhotoCard
              photo={photo}
              index={index}
              onRemove={() => onRemove(photo.id)}
            />
          </Reorder.Item>
        ))}
      </AnimatePresence>
    </Reorder.Group>
  );
}

// ============================================
// Простая версия без drag (для мобильных)
// ============================================

interface SimplePhotoGridProps {
  photos: PhotoItem[];
  onRemove: (id: string) => void;
  className?: string;
}

export function SimplePhotoGrid({
  photos,
  onRemove,
  className,
}: SimplePhotoGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3',
        className
      )}
    >
      <AnimatePresence mode="popLayout">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
            }}
            layout
          >
            <PhotoCard
              photo={photo}
              index={index}
              onRemove={() => onRemove(photo.id)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
