# Техническая архитектура

## Обзор системы

```
┌─────────────────────────────────────────────────────────────────┐
│                         MEMORIA                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐  │
│  │  Upload  │───▶│ Stylize  │───▶│ Animate  │───▶│  Music   │  │
│  │  Photos  │    │   (AI)   │    │   (AI)   │    │   (AI)   │  │
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘  │
│       │               │               │               │         │
│       ▼               ▼               ▼               ▼         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                     FFmpeg Assembly                       │  │
│  │              (Video + Audio → Final MP4)                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│                              ▼                                  │
│                       ┌──────────┐                             │
│                       │  Result  │                             │
│                       │ Download │                             │
│                       └──────────┘                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Стек технологий

| Слой | Технология | Обоснование |
|------|------------|-------------|
| **Frontend** | Next.js 14 (App Router) | Server Actions, отличный DX, Vercel-интеграция |
| **Стилизация** | TypeScript strict | Типобезопасность, лучший tooling |
| **UI** | Tailwind CSS + Framer Motion | Быстрая разработка, плавные анимации |
| **AI стилизация** | Replicate (SDXL) | Простой API, pay-per-use, хорошее качество |
| **AI анимация** | Luma Dream Machine | Лучшее соотношение цена/качество для img2video |
| **AI музыка** | Suno API | Уникальные треки, поддержка Shtrudel |
| **Сборка видео** | FFmpeg (via fluent-ffmpeg) | Стандарт индустрии, гибкость |
| **Хостинг** | Vercel | Zero-config для Next.js, Edge Functions |
| **Хранение** | Vercel Blob / Cloudinary | Временное хранение генераций |

## AI Pipeline — детальный поток

### Входные данные
- 5-15 фотографий (JPEG/PNG/WebP)
- Выбранный пресет настроения
- Параметры: длительность, формат

### Шаг 1: Предобработка фотографий
```
Время: ~2 секунды на фото
Стоимость: бесплатно (локально)

Действия:
├── Ресайз до 1024x1024 (сохраняя пропорции)
├── Оптимизация качества
├── Face detection для выбора crop-области
└── Сортировка по цветовой температуре
```

### Шаг 2: Стилизация через Replicate
```
API: Replicate (stability-ai/sdxl)
Время: ~15-20 секунд на фото
Стоимость: ~$0.05 на фото

Параллельность: до 5 фото одновременно
Fallback: stability-ai/stable-diffusion

Процесс:
├── Отправка фото + промпт (из пресета)
├── Получение стилизованного изображения
├── Сохранение в temp storage
└── Очередь следующего фото
```

### Шаг 3: Генерация переходов (анимация)
```
API: Luma Dream Machine
Время: ~30-45 секунд на переход
Стоимость: ~$0.03 за секунду

Процесс:
├── Пары соседних кадров → img2video
├── Генерация 3-5 секундного перехода
├── Морфинг + лёгкое движение камеры
└── Параллельная генерация где возможно

Альтернатива: Runway Gen-3 (дороже, качественнее)
Fallback: Ken Burns effect через FFmpeg
```

### Шаг 4: Генерация музыки
```
API: Suno AI
Время: ~30-60 секунд
Стоимость: ~$0.20 за минуту трека

Процесс:
├── Генерация Shtrudel промпта (на основе пресета)
├── Расчёт длительности (кадры × секунды)
├── Отправка в Suno API
└── Получение MP3/WAV

Fallback: предзаготовленные треки из библиотеки
```

### Шаг 5: Сборка финального видео
```
Инструмент: FFmpeg (fluent-ffmpeg)
Время: ~10-20 секунд
Стоимость: бесплатно

Процесс:
├── Конкатенация анимированных сегментов
├── Наложение музыки
├── Синхронизация audio/video
├── Добавление fade in/out
├── Экспорт в выбранный формат
└── Сохранение результата
```

### Результат
- MP4 файл (H.264, AAC audio)
- Разрешение: 1080x1920 (Stories) / 1080x1080 (Square)
- Длительность: 30-90 секунд
- Размер: ~15-30 MB

## Структура проекта

```
memoria/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (шрифты, meta)
│   ├── page.tsx                 # Главная — загрузка фото
│   ├── customize/
│   │   └── page.tsx             # Выбор стиля и настроек
│   ├── generate/
│   │   └── page.tsx             # Процесс генерации + прогресс
│   ├── result/
│   │   └── page.tsx             # Просмотр и скачивание
│   └── api/
│       ├── stylize/
│       │   └── route.ts         # API: стилизация через Replicate
│       ├── animate/
│       │   └── route.ts         # API: анимация через Luma
│       ├── music/
│       │   └── route.ts         # API: музыка через Suno
│       ├── assemble/
│       │   └── route.ts         # API: FFmpeg сборка
│       └── status/
│           └── route.ts         # API: статус генерации
│
├── components/
│   ├── ui/                      # Базовые UI компоненты
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Slider.tsx
│   │   └── Progress.tsx
│   ├── PhotoUpload/
│   │   ├── DropZone.tsx         # Drag & drop область
│   │   ├── PhotoGrid.tsx        # Сетка загруженных фото
│   │   └── PhotoCard.tsx        # Карточка одного фото
│   ├── StylePicker/
│   │   ├── PresetCard.tsx       # Карточка пресета
│   │   └── PresetGrid.tsx       # Сетка пресетов
│   ├── Generation/
│   │   ├── ProgressTracker.tsx  # Трекер этапов
│   │   ├── StepIndicator.tsx    # Индикатор шага
│   │   └── PreviewThumbs.tsx    # Превью готовых фото
│   └── Result/
│       ├── VideoPlayer.tsx      # Плеер результата
│       └── DownloadOptions.tsx  # Кнопки скачивания
│
├── services/                    # API клиенты
│   ├── replicate.ts            # Клиент Replicate API
│   ├── luma.ts                 # Клиент Luma API
│   ├── suno.ts                 # Клиент Suno API
│   └── ffmpeg.ts               # FFmpeg wrapper
│
├── lib/
│   ├── prompts.ts              # Генераторы промптов
│   ├── shtrudel.ts             # Генератор Shtrudel
│   ├── utils.ts                # Утилиты
│   └── storage.ts              # Работа с файлами
│
├── constants/
│   ├── design.ts               # Цвета, типографика, spacing
│   ├── presets.ts              # Пресеты стилей и музыки
│   └── config.ts               # Конфигурация приложения
│
├── types/
│   ├── index.ts                # Общие типы
│   ├── api.ts                  # Типы API ответов
│   └── presets.ts              # Типы пресетов
│
├── hooks/
│   ├── usePhotos.ts            # Управление фото
│   ├── useGeneration.ts        # Управление генерацией
│   └── useProgress.ts          # Трекинг прогресса
│
├── public/
│   ├── presets/                # Превью пресетов
│   └── fallback-music/         # Резервные треки
│
├── docs/                       # Документация
│   ├── SETUP.md
│   ├── STYLE_GUIDE.md
│   ├── ARCHITECTURE.md
│   ├── SHTRUDEL.md
│   └── TODO.md
│
├── .env.example                # Пример переменных окружения
├── tailwind.config.ts          # Конфигурация Tailwind
├── next.config.mjs             # Конфигурация Next.js
├── tsconfig.json               # TypeScript конфиг
└── package.json
```

## Поток данных

### 1. Загрузка фото
```typescript
// Пользователь загружает фото
photos: File[] → validatePhotos() → createPreviews() → store in state

// State
{
  photos: PhotoItem[],
  previews: string[], // base64 или blob URLs
  order: number[]
}
```

### 2. Выбор настроек
```typescript
// Пользователь выбирает пресет
preset: PresetId → loadPresetConfig() → merge with defaults

// Config
{
  preset: 'melancholy',
  duration: 60, // секунд
  format: '9:16', // Stories
  musicStyle: 'ambient'
}
```

### 3. Генерация
```typescript
// Запуск генерации
startGeneration({photos, config}) → 

// Последовательность
1. preprocessPhotos(photos)
2. stylizePhotos(processed, config.preset)  // параллельно
3. generateTransitions(stylized)             // частично параллельно
4. generateMusic(config)                     // параллельно с п.3
5. assembleVideo(animated, music)

// Статус обновляется через WebSocket или polling
{
  stage: 'stylizing' | 'animating' | 'music' | 'assembling',
  progress: number, // 0-100
  currentStep: string,
  completedPhotos: number,
  previewUrls: string[]
}
```

### 4. Результат
```typescript
// Генерация завершена
{
  videoUrl: string,      // URL для просмотра
  downloadUrl: string,   // URL для скачивания
  thumbnailUrl: string,  // Превью
  duration: number,
  size: number,
  expiresAt: Date        // Файл удалится через 24ч
}
```

## Оптимизация производительности

### Параллельная обработка
- Стилизация фото: до 5 параллельно (лимит Replicate)
- Анимация: до 3 параллельно (лимит Luma)
- Музыка генерируется одновременно с анимацией

### Кэширование
- Стилизованные фото кэшируются по hash
- Пресет-специфичные промпты компилируются один раз
- Fallback музыка хранится локально

### Оптимизация размера
- Входные фото ресайзятся до 1024px
- Промежуточные файлы в WebP
- Финальное видео оптимизируется FFmpeg

## Обработка ошибок

### Уровни fallback

```
Replicate недоступен
└── Попробовать альтернативную модель
    └── Показать ошибку с retry

Luma недоступен  
└── Использовать Ken Burns (FFmpeg)
    └── Показать ошибку с retry

Suno недоступен
└── Использовать fallback трек
    └── Показать ошибку с retry

FFmpeg ошибка
└── Retry с упрощёнными параметрами
    └── Показать ошибку
```

### Сообщения об ошибках

| Код | Причина | Сообщение пользователю |
|-----|---------|------------------------|
| `STYLIZE_FAILED` | Не удалось стилизовать фото | "Фото {n} не получилось стилизовать. Попробуйте другое или продолжите без него" |
| `ANIMATE_FAILED` | Ошибка анимации | "Не удалось создать переход. Используем простую анимацию" |
| `MUSIC_FAILED` | Suno недоступен | "Не удалось создать музыку. Используем подходящий трек из библиотеки" |
| `TIMEOUT` | Превышено время | "Генерация заняла слишком много времени. Попробуйте ещё раз" |

## Безопасность

### API ключи
- Все ключи хранятся в environment variables
- Никогда не отправляются на клиент
- Rate limiting на API routes

### Загрузка файлов
- Проверка MIME типа
- Максимальный размер: 10MB на фото
- Санитизация имён файлов
- Автоудаление через 24 часа

### Privacy
- Фото не сохраняются постоянно
- Нет аналитики/трекинга
- Результаты удаляются автоматически
