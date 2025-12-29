import type { PresetId } from '@/types';
import { STYLE_PRESETS } from '@/constants/presets';

/**
 * Генераторы промптов для AI-стилизации
 */

// ============================================
// Генерация промпта для стилизации
// ============================================

export interface StylizationPrompt {
  positive: string;
  negative: string;
  settings: {
    steps: number;
    cfgScale: number;
    sampler: string;
    seed?: number;
  };
}

/**
 * Генерирует промпт для стилизации изображения
 */
export function generateStylizationPrompt(
  presetId: PresetId,
  options?: {
    customModifiers?: string;
    seed?: number;
  }
): StylizationPrompt {
  const preset = STYLE_PRESETS[presetId];

  let positive = preset.prompt.positive;

  // Добавляем кастомные модификаторы если есть
  if (options?.customModifiers) {
    positive = `${positive}, ${options.customModifiers}`;
  }

  return {
    positive,
    negative: preset.prompt.negative,
    settings: {
      steps: 35,
      cfgScale: 7.5,
      sampler: 'DPM++ 2M Karras',
      seed: options?.seed,
    },
  };
}

// ============================================
// Промпты для разных типов фото
// ============================================

export const PHOTO_TYPE_MODIFIERS = {
  portrait: 'profile portrait, single figure, contemplative gaze, intimate mood',
  fullBody: 'figure study, person from behind, organic body language, flowing lines',
  couple: 'two figures intertwined, shared silhouette, intimate connection',
  group: 'multiple figures, group composition, shared moment',
  landscape: 'architectural sketch, minimalist landscape, vast space, lonely beauty',
  closeup: 'detail study, hands or face, extreme intimacy',
} as const;

export type PhotoType = keyof typeof PHOTO_TYPE_MODIFIERS;

/**
 * Добавляет модификатор типа фото к промпту
 */
export function addPhotoTypeModifier(
  basePrompt: string,
  photoType: PhotoType
): string {
  return `${basePrompt}, ${PHOTO_TYPE_MODIFIERS[photoType]}`;
}

// ============================================
// Качество и детализация
// ============================================

export const QUALITY_MODIFIERS = {
  high: 'highly detailed linework, professional illustration quality, masterful strokes',
  medium: 'detailed linework, artistic quality',
  fast: 'sketch quality, quick strokes', // для превью
} as const;

export type QualityLevel = keyof typeof QUALITY_MODIFIERS;

/**
 * Настройки для разных уровней качества
 */
export function getQualitySettings(level: QualityLevel) {
  const settings = {
    high: { steps: 40, cfgScale: 8, size: 1024 },
    medium: { steps: 30, cfgScale: 7.5, size: 1024 },
    fast: { steps: 20, cfgScale: 7, size: 768 },
  };
  return settings[level];
}

// ============================================
// Промпты для анимации
// ============================================

/**
 * Генерирует промпт для img2video анимации
 */
export function generateAnimationPrompt(presetId: PresetId): string {
  const moodToMotion: Record<PresetId, string> = {
    melancholy:
      'slow camera movement, gentle parallax, subtle breathing effect, contemplative pace',
    warm:
      'warm drift, nostalgic floating motion, soft zoom, gentle sway',
    minimal:
      'almost static, barely perceptible movement, zen stillness, single subtle motion',
    hope:
      'ascending movement, light rays animation, hopeful lift, gentle rise',
    cinematic:
      'dramatic dolly, cinematic sweep, epic scale motion, film-like movement',
  };

  return moodToMotion[presetId];
}

// ============================================
// Валидация промптов
// ============================================

/**
 * Проверяет промпт на наличие потенциально проблемных элементов
 */
export function validatePrompt(prompt: string): {
  isValid: boolean;
  warnings: string[];
} {
  const warnings: string[] = [];

  // Слишком длинный промпт
  if (prompt.length > 1000) {
    warnings.push('Промпт слишком длинный, может быть обрезан');
  }

  // Противоречивые термины
  const contradictions = [
    ['colorful', 'monochrome'],
    ['detailed', 'minimal'],
    ['busy', 'empty space'],
  ];

  for (const [term1, term2] of contradictions) {
    if (
      prompt.toLowerCase().includes(term1) &&
      prompt.toLowerCase().includes(term2)
    ) {
      warnings.push(`Противоречивые термины: "${term1}" и "${term2}"`);
    }
  }

  return {
    isValid: warnings.length === 0,
    warnings,
  };
}
