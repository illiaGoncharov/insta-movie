/**
 * Сервис для работы с Replicate API
 * Используется для стилизации изображений через Stable Diffusion
 */

import Replicate from 'replicate';
import { APP_CONFIG } from '@/constants/config';
import type { StylizationPrompt } from '@/lib/prompts';

// ============================================
// Типы
// ============================================

export interface StylizeOptions {
  imageUrl: string;
  prompt: StylizationPrompt;
  quality?: 'high' | 'medium' | 'fast';
}

export interface StylizeResult {
  imageUrl: string;
  processingTime: number;
}

// ============================================
// Клиент
// ============================================

let replicateClient: Replicate | null = null;

function getClient(): Replicate {
  if (!replicateClient) {
    const token = process.env.REPLICATE_API_TOKEN;
    if (!token) {
      throw new Error('REPLICATE_API_TOKEN is not set');
    }
    replicateClient = new Replicate({ auth: token });
  }
  return replicateClient;
}

// ============================================
// Стилизация
// ============================================

/**
 * Стилизует изображение через SDXL
 */
export async function stylizeImage(options: StylizeOptions): Promise<StylizeResult> {
  const client = getClient();
  const startTime = Date.now();

  const { imageUrl, prompt, quality = 'medium' } = options;

  // Настройки качества
  const qualitySettings = {
    high: { num_inference_steps: 40, guidance_scale: 8 },
    medium: { num_inference_steps: 30, guidance_scale: 7.5 },
    fast: { num_inference_steps: 20, guidance_scale: 7 },
  };

  const settings = qualitySettings[quality];

  try {
    // Используем img2img модель SDXL
    const output = await client.run(
      APP_CONFIG.ai.stylization.model as `${string}/${string}:${string}`,
      {
        input: {
          image: imageUrl,
          prompt: prompt.positive,
          negative_prompt: prompt.negative,
          num_inference_steps: settings.num_inference_steps,
          guidance_scale: settings.guidance_scale,
          scheduler: 'DPMSolverMultistep',
          strength: 0.75, // Сила трансформации (0.7-0.8 оптимально)
          num_outputs: 1,
          output_format: 'webp',
          output_quality: 90,
        },
      }
    );

    const processingTime = Date.now() - startTime;

    // Output — массив URL изображений
    const resultUrl = Array.isArray(output) ? output[0] : output;

    if (typeof resultUrl !== 'string') {
      throw new Error('Invalid response from Replicate');
    }

    return {
      imageUrl: resultUrl,
      processingTime,
    };
  } catch (error) {
    // Пробуем fallback модель
    console.warn('Primary model failed, trying fallback:', error);

    const fallbackOutput = await client.run(
      APP_CONFIG.ai.stylization.fallbackModel as `${string}/${string}:${string}`,
      {
        input: {
          image: imageUrl,
          prompt: prompt.positive,
          negative_prompt: prompt.negative,
          num_inference_steps: settings.num_inference_steps,
          guidance_scale: settings.guidance_scale,
          strength: 0.75,
        },
      }
    );

    const processingTime = Date.now() - startTime;
    const resultUrl = Array.isArray(fallbackOutput) ? fallbackOutput[0] : fallbackOutput;

    if (typeof resultUrl !== 'string') {
      throw new Error('Fallback model also failed');
    }

    return {
      imageUrl: resultUrl,
      processingTime,
    };
  }
}

/**
 * Стилизует несколько изображений параллельно
 */
export async function stylizeImages(
  images: Array<{ id: string; url: string }>,
  prompt: StylizationPrompt,
  options?: {
    concurrency?: number;
    quality?: 'high' | 'medium' | 'fast';
    onProgress?: (completed: number, total: number, result?: StylizeResult) => void;
  }
): Promise<Map<string, StylizeResult>> {
  const {
    concurrency = APP_CONFIG.rateLimits.maxConcurrentStylizations,
    quality = 'medium',
    onProgress,
  } = options || {};

  const results = new Map<string, StylizeResult>();
  let completed = 0;

  // Обрабатываем батчами
  for (let i = 0; i < images.length; i += concurrency) {
    const batch = images.slice(i, i + concurrency);

    const batchResults = await Promise.allSettled(
      batch.map(async (img) => {
        const result = await stylizeImage({
          imageUrl: img.url,
          prompt,
          quality,
        });
        return { id: img.id, result };
      })
    );

    for (const result of batchResults) {
      completed++;

      if (result.status === 'fulfilled') {
        results.set(result.value.id, result.value.result);
        onProgress?.(completed, images.length, result.value.result);
      } else {
        console.error('Failed to stylize image:', result.reason);
        onProgress?.(completed, images.length);
      }
    }
  }

  return results;
}

// ============================================
// Утилиты
// ============================================

/**
 * Проверяет доступность Replicate API
 */
export async function checkReplicateHealth(): Promise<boolean> {
  try {
    const client = getClient();
    // Простой запрос для проверки авторизации
    await client.models.get('stability-ai', 'sdxl');
    return true;
  } catch {
    return false;
  }
}

/**
 * Получает оставшийся баланс (если доступно)
 */
export async function getReplicateBalance(): Promise<number | null> {
  // Replicate не предоставляет API для баланса напрямую
  // Нужно проверять через их dashboard
  return null;
}
