/**
 * Основные типы приложения Memoria
 */

// ============================================
// Photo Types
// ============================================

export interface PhotoItem {
  id: string;
  file: File;
  preview: string; // base64 или blob URL
  order: number;
  status: 'pending' | 'processing' | 'stylized' | 'error';
  stylizedUrl?: string;
  error?: string;
}

// ============================================
// Preset Types
// ============================================

export type PresetId = 'melancholy' | 'warm' | 'minimal' | 'hope' | 'cinematic';

export interface StylePreset {
  id: PresetId;
  name: string;
  description: string;
  previewImage: string;
  prompt: {
    positive: string;
    negative: string;
  };
  musicTemplate: string;
  color: string; // Акцентный цвет для UI
}

// ============================================
// Format Types
// ============================================

export type AspectRatio = '9:16' | '1:1' | '16:9';

export interface FormatOption {
  id: AspectRatio;
  name: string;
  description: string;
  width: number;
  height: number;
}

// ============================================
// Generation Types
// ============================================

export type GenerationStage =
  | 'preparing'
  | 'stylizing'
  | 'animating'
  | 'generating-music'
  | 'assembling'
  | 'complete'
  | 'error';

export interface GenerationConfig {
  preset: PresetId;
  format: AspectRatio;
  duration: number; // секунды
  photoIds: string[];
}

export interface GenerationProgress {
  stage: GenerationStage;
  progress: number; // 0-100
  currentStep: string;
  completedPhotos: number;
  totalPhotos: number;
  previewUrls: string[];
  estimatedTimeRemaining?: number; // секунды
  error?: string;
}

export interface GenerationResult {
  id: string;
  videoUrl: string;
  downloadUrl: string;
  thumbnailUrl: string;
  duration: number;
  size: number; // bytes
  createdAt: Date;
  expiresAt: Date;
  config: GenerationConfig;
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: string;
  };
}

export interface StylizeResponse {
  imageUrl: string;
  processingTime: number;
}

export interface AnimateResponse {
  videoUrl: string;
  duration: number;
}

export interface MusicResponse {
  audioUrl: string;
  duration: number;
}

export interface AssembleResponse {
  videoUrl: string;
  downloadUrl: string;
  thumbnailUrl: string;
  duration: number;
  size: number;
}

// ============================================
// UI State Types
// ============================================

export interface AppState {
  photos: PhotoItem[];
  config: GenerationConfig | null;
  generation: GenerationProgress | null;
  result: GenerationResult | null;
}

export type Step = 'upload' | 'customize' | 'generate' | 'result';
