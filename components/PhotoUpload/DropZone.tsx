'use client';

import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LIMITS } from '@/constants/presets';
import { MESSAGES } from '@/constants/config';

// ============================================
// Типы
// ============================================

interface DropZoneProps {
  onFilesSelected: (files: File[]) => void;
  isProcessing?: boolean;
  disabled?: boolean;
  className?: string;
}

// ============================================
// Иконки
// ============================================

function UploadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
      />
    </svg>
  );
}

function ImageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
      />
    </svg>
  );
}

// ============================================
// Компонент
// ============================================

export function DropZone({
  onFilesSelected,
  isProcessing = false,
  disabled = false,
  className,
}: DropZoneProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFiles = useCallback((files: FileList | File[]): File[] => {
    const fileArray = Array.from(files);
    const validFiles: File[] = [];

    for (const file of fileArray) {
      // Проверка типа
      if (!LIMITS.allowedTypes.includes(file.type)) {
        setError(MESSAGES.upload.errors.wrongType);
        continue;
      }

      // Проверка размера
      if (file.size > LIMITS.maxFileSize) {
        setError(MESSAGES.upload.errors.tooLarge);
        continue;
      }

      validFiles.push(file);
    }

    return validFiles;
  }, []);

  const handleFiles = useCallback(
    (files: FileList | File[]) => {
      setError(null);
      const validFiles = validateFiles(files);

      if (validFiles.length > 0) {
        onFilesSelected(validFiles);
      }
    },
    [validateFiles, onFilesSelected]
  );

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragActive(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);

      if (disabled) return;

      const { files } = e.dataTransfer;
      if (files?.length) {
        handleFiles(files);
      }
    },
    [disabled, handleFiles]
  );

  const handleClick = useCallback(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.click();
    }
  }, [disabled]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { files } = e.target;
      if (files?.length) {
        handleFiles(files);
      }
      // Сбрасываем значение чтобы можно было выбрать те же файлы
      e.target.value = '';
    },
    [handleFiles]
  );

  return (
    <motion.div
      className={cn(
        'dropzone',
        'relative p-12',
        'flex flex-col items-center justify-center gap-4',
        'min-h-[240px]',
        isDragActive && 'active',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
      whileHover={!disabled ? { scale: 1.01 } : undefined}
      whileTap={!disabled ? { scale: 0.99 } : undefined}
      animate={{
        borderColor: isDragActive ? 'var(--color-primary)' : undefined,
      }}
    >
      {/* Hidden Input */}
      <input
        ref={inputRef}
        type="file"
        accept={LIMITS.allowedTypes.join(',')}
        multiple
        onChange={handleInputChange}
        className="sr-only"
        disabled={disabled}
      />

      {/* Icon */}
      <motion.div
        className={cn(
          'w-16 h-16 rounded-2xl',
          'flex items-center justify-center',
          'bg-bg-elevated',
          isDragActive && 'bg-primary/20'
        )}
        animate={{
          y: isDragActive ? -5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {isProcessing ? (
          <motion.div
            className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        ) : isDragActive ? (
          <UploadIcon className="w-8 h-8 text-primary" />
        ) : (
          <ImageIcon className="w-8 h-8 text-text-muted" />
        )}
      </motion.div>

      {/* Text */}
      <div className="text-center">
        <p className="text-body-lg font-medium mb-1">
          {isProcessing
            ? MESSAGES.upload.processing
            : isDragActive
            ? MESSAGES.upload.dragActive
            : MESSAGES.upload.subtitle}
        </p>
        <p className="text-body-sm text-text-muted">
          JPG, PNG, WebP до 10MB
        </p>
      </div>

      {/* Error */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-body-sm text-error"
        >
          {error}
        </motion.p>
      )}

      {/* Decorative border animation */}
      {isDragActive && (
        <motion.div
          className="absolute inset-0 rounded-3xl border-2 border-primary"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: [0.5, 1, 0.5], scale: 1 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}
