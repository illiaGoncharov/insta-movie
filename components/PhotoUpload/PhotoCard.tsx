'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { PhotoItem } from '@/types';

// ============================================
// Типы
// ============================================

interface PhotoCardProps {
  photo: PhotoItem;
  index: number;
  onRemove: () => void;
  className?: string;
}

// ============================================
// Иконки
// ============================================

function XIcon({ className }: { className?: string }) {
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
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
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
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

// ============================================
// Компонент
// ============================================

export function PhotoCard({
  photo,
  index,
  onRemove,
  className,
}: PhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const statusColors = {
    pending: 'bg-text-muted',
    processing: 'bg-warning',
    stylized: 'bg-success',
    error: 'bg-error',
  };

  return (
    <motion.div
      className={cn(
        'relative aspect-square rounded-xl overflow-hidden',
        'bg-bg-elevated',
        'group',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <Image
        src={photo.preview}
        alt={`Photo ${index + 1}`}
        fill
        className={cn(
          'object-cover transition-all duration-300',
          isLoaded ? 'opacity-100' : 'opacity-0',
          isHovered && 'scale-105'
        )}
        onLoad={() => setIsLoaded(true)}
        sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, 20vw"
      />

      {/* Skeleton while loading */}
      {!isLoaded && (
        <div className="absolute inset-0 shimmer" />
      )}

      {/* Index badge */}
      <div
        className={cn(
          'absolute top-2 left-2',
          'w-6 h-6 rounded-full',
          'bg-bg/80 backdrop-blur-sm',
          'flex items-center justify-center',
          'text-caption font-medium',
          'transition-opacity duration-200',
          isHovered ? 'opacity-0' : 'opacity-100'
        )}
      >
        {index + 1}
      </div>

      {/* Status indicator */}
      {photo.status !== 'pending' && (
        <div
          className={cn(
            'absolute top-2 right-2',
            'w-5 h-5 rounded-full',
            'flex items-center justify-center',
            statusColors[photo.status]
          )}
        >
          {photo.status === 'stylized' && (
            <CheckIcon className="w-3 h-3 text-white" />
          )}
          {photo.status === 'processing' && (
            <motion.div
              className="w-2.5 h-2.5 border border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>
      )}

      {/* Hover overlay with remove button */}
      <motion.div
        className={cn(
          'absolute inset-0',
          'bg-gradient-to-t from-black/60 via-transparent to-transparent',
          'flex items-end justify-center p-3',
          'pointer-events-none'
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.button
          className={cn(
            'w-8 h-8 rounded-full',
            'bg-error/90 backdrop-blur-sm',
            'flex items-center justify-center',
            'text-white',
            'pointer-events-auto',
            'hover:bg-error',
            'transition-colors'
          )}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Удалить фото"
        >
          <XIcon className="w-4 h-4" />
        </motion.button>
      </motion.div>

      {/* Drag handle visual hint */}
      <motion.div
        className={cn(
          'absolute inset-0 rounded-xl',
          'border-2 border-primary',
          'pointer-events-none'
        )}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0 }}
        whileTap={{ opacity: 1 }}
      />
    </motion.div>
  );
}
