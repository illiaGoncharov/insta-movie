# Настройка проекта

## Требования

- Node.js 18+
- npm или pnpm
- FFmpeg (для локальной сборки видео)

## Установка

```bash
# Клонирование репозитория
git clone <repo-url>
cd memoria

# Установка зависимостей
npm install

# Копирование файла окружения
cp .env.example .env.local
```

## API ключи

### 1. Replicate (стилизация изображений)

Replicate предоставляет доступ к Stable Diffusion и другим моделям.

1. Зарегистрируйся на [replicate.com](https://replicate.com)
2. Перейди в Settings → API tokens
3. Создай новый токен
4. Добавь в `.env.local`:

```env
REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Стоимость:** ~$0.05 за изображение (зависит от модели)

### 2. Luma AI (анимация)

Luma Dream Machine создаёт плавную анимацию из изображений.

1. Зарегистрируйся на [lumalabs.ai](https://lumalabs.ai)
2. Получи API доступ (Dream Machine API)
3. Добавь в `.env.local`:

```env
LUMA_API_KEY=luma_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Стоимость:** ~$0.03 за секунду видео

### 3. Suno (генерация музыки)

Suno AI генерирует оригинальные музыкальные треки.

1. Зарегистрируйся на [suno.ai](https://suno.ai)
2. Подпишись на Pro план для API доступа
3. Добавь в `.env.local`:

```env
SUNO_API_KEY=suno_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Стоимость:** ~$0.02 за секунду трека (в рамках подписки)

### 4. (Опционально) Cloudinary

Для хранения и оптимизации изображений.

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=xxxxxxxxxxxxx
CLOUDINARY_API_SECRET=xxxxxxxxxxxxx
```

## Полный файл .env.local

```env
# AI Services
REPLICATE_API_TOKEN=r8_xxxxx
LUMA_API_KEY=luma_xxxxx
SUNO_API_KEY=suno_xxxxx

# Optional: Image hosting
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# App settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
MAX_PHOTOS=15
MIN_PHOTOS=5
DEFAULT_VIDEO_DURATION=60
```

## FFmpeg (для локальной разработки)

### macOS

```bash
brew install ffmpeg
```

### Ubuntu/Debian

```bash
sudo apt update
sudo apt install ffmpeg
```

### Windows

Скачай с [ffmpeg.org](https://ffmpeg.org/download.html) и добавь в PATH.

### Проверка установки

```bash
ffmpeg -version
```

## Запуск

### Режим разработки

```bash
npm run dev
```

Открой http://localhost:3000

### Production сборка

```bash
npm run build
npm run start
```

### Деплой на Vercel

```bash
# Установи Vercel CLI
npm i -g vercel

# Деплой
vercel
```

**Важно:** Добавь все переменные окружения в Vercel Dashboard → Settings → Environment Variables.

## Проверка работоспособности

После запуска проверь:

1. ✅ Главная страница загружается
2. ✅ Можно загрузить фото (drag & drop)
3. ✅ Пресеты стилей отображаются
4. ✅ API статус показывает "Connected"

## Troubleshooting

### "API key invalid"

- Проверь что ключ скопирован полностью
- Убедись что нет пробелов в начале/конце
- Проверь что сервис активен (не истёк trial)

### "FFmpeg not found"

- Убедись что FFmpeg установлен: `ffmpeg -version`
- На Vercel FFmpeg недоступен — используй serverless функции с `@ffmpeg/ffmpeg`

### "Rate limit exceeded"

- Replicate: подожди 1 минуту или апгрейдь план
- Suno: ограничение ~200 генераций/день на Pro плане

### Медленная генерация

- Первый запрос может быть медленным (cold start)
- Последующие быстрее за счёт кэширования
