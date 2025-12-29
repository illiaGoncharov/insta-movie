import type { StylePreset, FormatOption, PresetId } from '@/types';

/**
 * Пресеты стилей для стилизации и музыки
 */

// ============================================
// Базовые промпты (общие для всех пресетов)
// ============================================

const BASE_POSITIVE = `minimalist line art illustration, single continuous thin black ink lines on cream white paper, 
delicate sketch style, negative space composition, 70% empty space, 
graphic novel aesthetic, hand-drawn feel, imperfect lines, organic strokes,
inspired by @savemymind instagram artist style,
high quality, detailed linework, artistic illustration`;

const BASE_NEGATIVE = `photorealistic, 3d render, anime, cartoon, colorful, saturated colors,
busy background, cluttered composition, centered composition,
thick outlines, bold lines, harsh contrast, sharp edges,
digital art look, perfect symmetry, corporate style,
watermark, text, signature, frame, border,
low quality, blurry, noisy, artifacts,
multiple figures crowded, complex scenes`;

// ============================================
// Пресеты стилей
// ============================================

export const STYLE_PRESETS: Record<PresetId, StylePreset> = {
  melancholy: {
    id: 'melancholy',
    name: 'Меланхолия',
    description: 'Созерцательная тишина, много пустого пространства',
    previewImage: '/presets/melancholy.jpg',
    prompt: {
      positive: `${BASE_POSITIVE}, melancholic atmosphere, figure study, 
soft shadows, no harsh contrast, gentle gradients, contemplative mood,
solitary figure, vast emptiness, poetic solitude`,
      negative: BASE_NEGATIVE,
    },
    musicTemplate: 'melancholy',
    color: '#6366F1',
  },

  warm: {
    id: 'warm',
    name: 'Тепло',
    description: 'Ностальгия, тёплые воспоминания, мягкий свет',
    previewImage: '/presets/warm.jpg',
    prompt: {
      positive: `${BASE_POSITIVE}, warm sepia undertones, nostalgic atmosphere,
golden hour feeling, gentle warmth, intimate moment,
soft light, comfortable silence, tender emotions`,
      negative: `${BASE_NEGATIVE}, cold colors, blue tones`,
    },
    musicTemplate: 'warm',
    color: '#F59E0B',
  },

  minimal: {
    id: 'minimal',
    name: 'Минимал',
    description: 'Экстремальный минимализм, почти абстракция',
    previewImage: '/presets/minimal.jpg',
    prompt: {
      positive: `${BASE_POSITIVE}, extreme minimalism, abstract figure,
single stroke essence, maximum negative space, 85% empty space,
essential lines only, zen simplicity, meditative quality`,
      negative: `${BASE_NEGATIVE}, detailed, complex, busy`,
    },
    musicTemplate: 'minimal',
    color: '#71717A',
  },

  hope: {
    id: 'hope',
    name: 'Надежда',
    description: 'Светлая грусть, движение к свету',
    previewImage: '/presets/hope.jpg',
    prompt: {
      positive: `${BASE_POSITIVE}, hopeful atmosphere, light breaking through,
ascending composition, gentle warmth, quiet strength,
bittersweet beauty, transformation, new beginning`,
      negative: `${BASE_NEGATIVE}, dark, heavy, depressing`,
    },
    musicTemplate: 'hope',
    color: '#22C55E',
  },

  cinematic: {
    id: 'cinematic',
    name: 'Кинематограф',
    description: 'Драматичный, широкий, киношный',
    previewImage: '/presets/cinematic.jpg',
    prompt: {
      positive: `${BASE_POSITIVE}, cinematic composition, dramatic shadows,
film noir influence, wide aspect ratio feel, epic scale,
theatrical lighting, story moment, narrative tension`,
      negative: `${BASE_NEGATIVE}, flat lighting, mundane`,
    },
    musicTemplate: 'cinematic',
    color: '#EF4444',
  },
};

// ============================================
// Форматы видео
// ============================================

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    id: '9:16',
    name: 'Stories',
    description: 'Instagram Stories, TikTok, Reels',
    width: 1080,
    height: 1920,
  },
  {
    id: '1:1',
    name: 'Square',
    description: 'Instagram Feed, Facebook',
    width: 1080,
    height: 1080,
  },
  {
    id: '16:9',
    name: 'Landscape',
    description: 'YouTube, Desktop',
    width: 1920,
    height: 1080,
  },
];

// ============================================
// Настройки длительности
// ============================================

export const DURATION_OPTIONS = [
  { value: 30, label: '30 сек', description: 'Короткий клип' },
  { value: 45, label: '45 сек', description: 'Instagram Reels' },
  { value: 60, label: '1 мин', description: 'Рекомендуемый' },
  { value: 90, label: '1.5 мин', description: 'Развёрнутый' },
];

// ============================================
// Лимиты
// ============================================

export const LIMITS = {
  minPhotos: 5,
  maxPhotos: 15,
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
  defaultDuration: 60,
};

// ============================================
// Хелперы
// ============================================

export function getPreset(id: PresetId): StylePreset {
  return STYLE_PRESETS[id];
}

export function getFormat(id: string): FormatOption | undefined {
  return FORMAT_OPTIONS.find((f) => f.id === id);
}

export function calculateDuration(photoCount: number): number {
  // ~5-6 секунд на фото + intro/outro
  const perPhoto = 5.5;
  const introOutro = 5;
  return Math.round(photoCount * perPhoto + introOutro);
}

export function getRecommendedDuration(photoCount: number): number {
  const calculated = calculateDuration(photoCount);
  // Округляем до ближайшего стандартного значения
  const options = DURATION_OPTIONS.map((o) => o.value);
  return options.reduce((prev, curr) =>
    Math.abs(curr - calculated) < Math.abs(prev - calculated) ? curr : prev
  );
}
