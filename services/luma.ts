/**
 * Сервис для работы с Luma Dream Machine API
 * Используется для анимации изображений (img2video)
 */

// ============================================
// Типы
// ============================================

export interface AnimateOptions {
  imageUrl: string;
  prompt: string;
  duration?: number; // секунды (3-5 обычно)
  aspectRatio?: '16:9' | '9:16' | '1:1';
}

export interface AnimateResult {
  videoUrl: string;
  duration: number;
  processingTime: number;
}

interface LumaApiResponse {
  id: string;
  state: 'pending' | 'processing' | 'completed' | 'failed';
  video_url?: string;
  failure_reason?: string;
}

// ============================================
// Конфигурация
// ============================================

const LUMA_API_BASE = 'https://api.lumalabs.ai/dream-machine/v1';

function getApiKey(): string {
  const key = process.env.LUMA_API_KEY;
  if (!key) {
    throw new Error('LUMA_API_KEY is not set');
  }
  return key;
}

// ============================================
// Анимация
// ============================================

/**
 * Создаёт анимацию из изображения
 */
export async function animateImage(options: AnimateOptions): Promise<AnimateResult> {
  const startTime = Date.now();
  const {
    imageUrl,
    prompt,
    duration = 4,
    aspectRatio = '9:16',
  } = options;

  const apiKey = getApiKey();

  // Создаём задачу генерации
  const createResponse = await fetch(`${LUMA_API_BASE}/generations`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      keyframes: {
        frame0: {
          type: 'image',
          url: imageUrl,
        },
      },
      aspect_ratio: aspectRatio,
      loop: false,
    }),
  });

  if (!createResponse.ok) {
    const error = await createResponse.text();
    throw new Error(`Failed to create animation: ${error}`);
  }

  const generation = await createResponse.json() as LumaApiResponse;

  // Ждём завершения генерации
  const result = await pollForCompletion(generation.id, apiKey);

  const processingTime = Date.now() - startTime;

  if (!result.video_url) {
    throw new Error('No video URL in result');
  }

  return {
    videoUrl: result.video_url,
    duration,
    processingTime,
  };
}

/**
 * Поллинг статуса генерации
 */
async function pollForCompletion(
  generationId: string,
  apiKey: string,
  maxAttempts = 60, // ~2 минуты при интервале 2 сек
  intervalMs = 2000
): Promise<LumaApiResponse> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const response = await fetch(
      `${LUMA_API_BASE}/generations/${generationId}`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to check generation status');
    }

    const status = await response.json() as LumaApiResponse;

    if (status.state === 'completed') {
      return status;
    }

    if (status.state === 'failed') {
      throw new Error(status.failure_reason || 'Generation failed');
    }

    // Ждём перед следующей проверкой
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error('Generation timed out');
}

/**
 * Создаёт переходы между изображениями
 */
export async function createTransitions(
  images: string[],
  prompt: string,
  options?: {
    aspectRatio?: '16:9' | '9:16' | '1:1';
    onProgress?: (completed: number, total: number) => void;
  }
): Promise<AnimateResult[]> {
  const { aspectRatio = '9:16', onProgress } = options || {};
  const results: AnimateResult[] = [];
  const total = images.length - 1; // Переходов на 1 меньше чем изображений

  for (let i = 0; i < images.length - 1; i++) {
    try {
      // Для перехода используем начальное изображение
      // и промпт описывающий движение к следующему
      const result = await animateImage({
        imageUrl: images[i],
        prompt: `${prompt}, transitioning to next scene, smooth camera movement`,
        aspectRatio,
      });

      results.push(result);
      onProgress?.(i + 1, total);
    } catch (error) {
      console.error(`Failed to create transition ${i}:`, error);
      // Продолжаем с остальными, но отмечаем ошибку
      onProgress?.(i + 1, total);
    }
  }

  return results;
}

// ============================================
// Fallback: Ken Burns эффект
// ============================================

/**
 * Генерирует параметры для Ken Burns эффекта (fallback)
 * Используется если Luma недоступен
 */
export function generateKenBurnsParams(
  index: number,
  total: number
): {
  startScale: number;
  endScale: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
} {
  // Чередуем zoom in/out и направления
  const isZoomIn = index % 2 === 0;
  const directions = [
    { startX: 0, startY: 0, endX: -0.1, endY: -0.1 },
    { startX: -0.1, startY: 0, endX: 0.1, endY: -0.1 },
    { startX: 0, startY: -0.1, endX: -0.1, endY: 0.1 },
    { startX: 0.1, startY: 0.1, endX: 0, endY: 0 },
  ];

  const dir = directions[index % directions.length];

  return {
    startScale: isZoomIn ? 1 : 1.15,
    endScale: isZoomIn ? 1.15 : 1,
    ...dir,
  };
}

// ============================================
// Утилиты
// ============================================

/**
 * Проверяет доступность Luma API
 */
export async function checkLumaHealth(): Promise<boolean> {
  try {
    const apiKey = getApiKey();
    const response = await fetch(`${LUMA_API_BASE}/generations`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });
    return response.ok;
  } catch {
    return false;
  }
}
