/**
 * Конфигурация приложения Memoria
 */

export const APP_CONFIG = {
  name: 'Memoria',
  tagline: 'Превращаем воспоминания в искусство',
  description:
    'Трансформируйте ваши фотографии в анимированный художественный ролик с уникальным музыкальным сопровождением',

  // URLs
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',

  // Лимиты загрузки
  upload: {
    minPhotos: parseInt(process.env.MIN_PHOTOS || '5'),
    maxPhotos: parseInt(process.env.MAX_PHOTOS || '15'),
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp'],
  },

  // Генерация
  generation: {
    defaultDuration: parseInt(process.env.DEFAULT_VIDEO_DURATION || '60'),
    defaultFormat: '9:16' as const,
    defaultPreset: 'melancholy' as const,
    imageSize: 1024,
    transitionDuration: 3, // секунды на переход между кадрами
  },

  // Временные файлы
  storage: {
    expirationHours: parseInt(process.env.FILE_EXPIRATION_HOURS || '24'),
    tempDir: '/tmp/memoria',
  },

  // AI сервисы - дефолтные модели
  ai: {
    stylization: {
      model: 'stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b',
      fallbackModel: 'stability-ai/stable-diffusion:ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4',
    },
    animation: {
      // Luma Dream Machine
      provider: 'luma',
    },
    music: {
      // Suno
      provider: 'suno',
    },
  },

  // Таймауты (в миллисекундах)
  timeouts: {
    stylization: 60000, // 1 минута на фото
    animation: 120000, // 2 минуты на переход
    music: 90000, // 1.5 минуты на трек
    assembly: 60000, // 1 минута на сборку
  },

  // Rate limits
  rateLimits: {
    maxConcurrentStylizations: 5,
    maxConcurrentAnimations: 3,
  },
} as const;

// ============================================
// Сообщения для UI
// ============================================

export const MESSAGES = {
  upload: {
    title: 'Загрузите фотографии',
    subtitle: 'Перетащите файлы или нажмите для выбора',
    hint: `От ${APP_CONFIG.upload.minPhotos} до ${APP_CONFIG.upload.maxPhotos} фотографий`,
    dragActive: 'Отпустите файлы здесь',
    processing: 'Обрабатываем...',
    errors: {
      tooFew: `Минимум ${APP_CONFIG.upload.minPhotos} фотографий`,
      tooMany: `Максимум ${APP_CONFIG.upload.maxPhotos} фотографий`,
      tooLarge: 'Файл слишком большой (максимум 10MB)',
      wrongType: 'Неподдерживаемый формат (только JPG, PNG, WebP)',
    },
  },

  customize: {
    title: 'Настройте стиль',
    subtitle: 'Выберите настроение для вашего видео',
    presetLabel: 'Стиль',
    formatLabel: 'Формат',
    durationLabel: 'Длительность',
  },

  generation: {
    title: 'Создаём магию',
    subtitle: 'Это займёт несколько минут',
    stages: {
      preparing: 'Подготовка изображений...',
      stylizing: 'Стилизация фотографий...',
      animating: 'Создание анимации...',
      'generating-music': 'Генерация музыки...',
      assembling: 'Сборка видео...',
      complete: 'Готово!',
      error: 'Произошла ошибка',
    },
  },

  result: {
    title: 'Ваше видео готово',
    subtitle: 'Скачайте или поделитесь с друзьями',
    downloadButton: 'Скачать MP4',
    regenerateMusic: 'Новая музыка',
    startOver: 'Создать новое',
    expirationWarning: 'Файл будет удалён через 24 часа',
  },

  errors: {
    generic: 'Что-то пошло не так. Попробуйте ещё раз.',
    network: 'Проблемы с сетью. Проверьте подключение.',
    timeout: 'Генерация заняла слишком много времени.',
    stylizeFailed: 'Не удалось стилизовать фото',
    animateFailed: 'Не удалось создать анимацию',
    musicFailed: 'Не удалось сгенерировать музыку',
    assembleFailed: 'Не удалось собрать видео',
  },
} as const;

export type MessageKey = keyof typeof MESSAGES;
