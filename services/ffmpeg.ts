/**
 * Сервис для работы с FFmpeg
 * Используется для сборки финального видео
 */

// ============================================
// Типы
// ============================================

export interface AssembleOptions {
  videoSegments: string[]; // URLs или пути к видео сегментам
  audioUrl: string; // URL аудио трека
  outputFormat: 'mp4' | 'webm';
  resolution: {
    width: number;
    height: number;
  };
  fadeIn?: number; // секунды
  fadeOut?: number; // секунды
}

export interface AssembleResult {
  outputPath: string;
  duration: number;
  size: number;
}

export interface KenBurnsOptions {
  images: string[]; // URLs или пути к изображениям
  audioUrl: string;
  duration: number; // общая длительность
  resolution: {
    width: number;
    height: number;
  };
}

// ============================================
// FFmpeg команды (для серверной части)
// ============================================

/**
 * Генерирует FFmpeg команду для сборки видео из сегментов
 */
export function generateAssembleCommand(options: AssembleOptions): string {
  const {
    videoSegments,
    audioUrl,
    resolution,
    fadeIn = 1,
    fadeOut = 1,
  } = options;

  // Создаём файл списка для конкатенации
  const concatInputs = videoSegments
    .map((_, i) => `-i segment_${i}.mp4`)
    .join(' ');

  // Filter complex для конкатенации и fade
  const filterComplex = [
    // Конкатенация всех видео
    `concat=n=${videoSegments.length}:v=1:a=0[v]`,
    // Добавляем fade in/out
    `[v]fade=t=in:st=0:d=${fadeIn},fade=t=out:st=\${duration-${fadeOut}}:d=${fadeOut}[vout]`,
  ].join(';');

  return `ffmpeg ${concatInputs} -i ${audioUrl} \
    -filter_complex "${filterComplex}" \
    -map "[vout]" -map ${videoSegments.length}:a \
    -c:v libx264 -preset medium -crf 23 \
    -c:a aac -b:a 192k \
    -s ${resolution.width}x${resolution.height} \
    -shortest \
    output.mp4`;
}

/**
 * Генерирует FFmpeg команду для Ken Burns эффекта (fallback анимация)
 */
export function generateKenBurnsCommand(options: KenBurnsOptions): string {
  const { images, audioUrl, duration, resolution } = options;
  const durationPerImage = duration / images.length;

  // Генерируем filter для каждого изображения
  const filters: string[] = [];

  images.forEach((_, index) => {
    // Чередуем zoom in и zoom out
    const zoomDirection = index % 2 === 0 ? 'in' : 'out';
    const startZoom = zoomDirection === 'in' ? 1 : 1.3;
    const endZoom = zoomDirection === 'in' ? 1.3 : 1;

    // Вычисляем параметры zoompan
    // zoompan делает плавный zoom и pan
    filters.push(
      `[${index}:v]scale=8000:-1,` +
      `zoompan=z='if(lte(zoom,${startZoom}),${startZoom},` +
      `max(${endZoom},zoom-0.001))':` +
      `x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':` +
      `d=${Math.round(durationPerImage * 25)}:` +
      `s=${resolution.width}x${resolution.height},` +
      `fade=t=out:st=${durationPerImage - 0.5}:d=0.5[v${index}]`
    );
  });

  // Конкатенируем все
  const concatInputs = images.map((_, i) => `[v${i}]`).join('');
  filters.push(`${concatInputs}concat=n=${images.length}:v=1:a=0[vout]`);

  const inputArgs = images.map((img) => `-loop 1 -t ${durationPerImage} -i "${img}"`).join(' ');

  return `ffmpeg ${inputArgs} -i "${audioUrl}" \
    -filter_complex "${filters.join(';')}" \
    -map "[vout]" -map ${images.length}:a \
    -c:v libx264 -preset medium -crf 23 \
    -c:a aac -b:a 192k \
    -pix_fmt yuv420p \
    -shortest \
    output.mp4`;
}

/**
 * Генерирует команду для создания thumbnail
 */
export function generateThumbnailCommand(
  videoPath: string,
  outputPath: string,
  timestamp: number = 1
): string {
  return `ffmpeg -i "${videoPath}" -ss ${timestamp} -vframes 1 -q:v 2 "${outputPath}"`;
}

/**
 * Генерирует команду для получения длительности видео
 */
export function generateDurationCommand(videoPath: string): string {
  return `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${videoPath}"`;
}

// ============================================
// Утилиты для клиентской части
// ============================================

/**
 * Параметры Ken Burns для CSS/JS анимации
 * Используется для превью или веб-анимации
 */
export function getKenBurnsCSS(
  index: number,
  duration: number
): {
  animation: string;
  keyframes: string;
} {
  const name = `kenburns_${index}`;
  const isZoomIn = index % 2 === 0;

  const keyframes = isZoomIn
    ? `
    @keyframes ${name} {
      0% { transform: scale(1) translate(0, 0); }
      100% { transform: scale(1.2) translate(-5%, -5%); }
    }
  `
    : `
    @keyframes ${name} {
      0% { transform: scale(1.2) translate(-5%, -5%); }
      100% { transform: scale(1) translate(0, 0); }
    }
  `;

  return {
    animation: `${name} ${duration}s ease-in-out`,
    keyframes,
  };
}

// ============================================
// Расчёт параметров
// ============================================

/**
 * Вычисляет оптимальный битрейт для видео
 */
export function calculateBitrate(
  resolution: { width: number; height: number },
  duration: number,
  targetSizeMB: number = 30
): number {
  // targetSize в битах / длительность = битрейт
  const targetSizeBits = targetSizeMB * 8 * 1024 * 1024;
  const audioBitrate = 192 * 1024; // 192kbps для аудио
  const videoBitrate = (targetSizeBits / duration) - audioBitrate;

  // Минимум 1Mbps, максимум 8Mbps
  return Math.max(1000000, Math.min(8000000, videoBitrate));
}

/**
 * Вычисляет размер файла (приблизительно)
 */
export function estimateFileSize(
  duration: number,
  videoBitrate: number = 4000000,
  audioBitrate: number = 192000
): number {
  return ((videoBitrate + audioBitrate) * duration) / 8;
}
