/**
 * Дизайн-система Memoria
 * Константы для использования в коде (дублируют Tailwind для JS)
 */

// ============================================
// Цветовая палитра
// ============================================

export const Colors = {
  // Primary — приглушённый индиго
  primary: {
    DEFAULT: '#6366F1',
    hover: '#818CF8',
    muted: '#4F46E5',
  },

  // Background — глубокий графит
  bg: {
    DEFAULT: '#0A0A0B',
    surface: '#141416',
    elevated: '#1C1C1F',
    hover: '#242428',
  },

  // Text
  text: {
    primary: '#FAFAFA',
    secondary: '#A1A1AA',
    muted: '#52525B',
    inverse: '#09090B',
  },

  // Borders
  border: {
    DEFAULT: '#27272A',
    muted: '#1C1C1F',
    focus: '#6366F1',
  },

  // States
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',

  // Progress
  progress: {
    track: '#27272A',
    fill: '#6366F1',
  },

  // Художественные акценты
  cream: '#FAF7F2',
  ink: '#1A1A1A',
} as const;

// ============================================
// Типографика
// ============================================

export const Typography = {
  fontFamily: {
    sans: 'DM Sans, system-ui, sans-serif',
    mono: 'JetBrains Mono, Consolas, monospace',
    display: 'Outfit, system-ui, sans-serif',
  },

  // Размеры в пикселях
  sizes: {
    displayLg: { fontSize: 48, fontWeight: 600, lineHeight: 1.1 },
    displayMd: { fontSize: 32, fontWeight: 600, lineHeight: 1.2 },
    displaySm: { fontSize: 24, fontWeight: 500, lineHeight: 1.3 },
    bodyLg: { fontSize: 18, fontWeight: 400, lineHeight: 1.6 },
    bodyMd: { fontSize: 16, fontWeight: 400, lineHeight: 1.5 },
    bodySm: { fontSize: 14, fontWeight: 400, lineHeight: 1.4 },
    caption: { fontSize: 12, fontWeight: 400, lineHeight: 1.4 },
  },
} as const;

// ============================================
// Spacing
// ============================================

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// ============================================
// Border Radius
// ============================================

export const Radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

// ============================================
// Shadows
// ============================================

export const Shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  glow: '0 0 20px rgba(99, 102, 241, 0.3)',
} as const;

// ============================================
// Анимации
// ============================================

export const Animations = {
  // Длительности
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
    slowest: 800,
  },

  // Easing функции
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },

  // Framer Motion variants
  variants: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    fadeUp: {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 },
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
    },
    slideInRight: {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -20 },
    },
  },
} as const;

// ============================================
// Breakpoints
// ============================================

export const Breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// ============================================
// Z-Index
// ============================================

export const ZIndex = {
  dropdown: 1000,
  sticky: 1100,
  modal: 1200,
  popover: 1300,
  tooltip: 1400,
  toast: 1500,
} as const;
