/**
 * Сервис для работы с Suno API
 * Используется для генерации музыки
 */

import { generateShtrudelPrompt, type ShtrudelConfig } from '@/lib/shtrudel';

// ============================================
// Типы
// ============================================

export interface MusicOptions {
  config: ShtrudelConfig;
  title?: string;
}

export interface MusicResult {
  audioUrl: string;
  duration: number;
  title: string;
  processingTime: number;
}

interface SunoGenerationResponse {
  id: string;
  status: 'pending' | 'processing' | 'complete' | 'error';
  audio_url?: string;
  duration?: number;
  title?: string;
  error?: string;
}

// ============================================
// Конфигурация
// ============================================

// Suno API endpoint (может измениться)
const SUNO_API_BASE = 'https://api.suno.ai/v1';

function getApiKey(): string {
  const key = process.env.SUNO_API_KEY;
  if (!key) {
    throw new Error('SUNO_API_KEY is not set');
  }
  return key;
}

// ============================================
// Генерация музыки
// ============================================

/**
 * Генерирует музыкальный трек через Suno
 */
export async function generateMusic(options: MusicOptions): Promise<MusicResult> {
  const startTime = Date.now();
  const { config, title = 'Memoria Track' } = options;

  const apiKey = getApiKey();
  const prompt = generateShtrudelPrompt(config);

  // Создаём задачу генерации
  const createResponse = await fetch(`${SUNO_API_BASE}/generations`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      duration: config.duration,
      title,
      make_instrumental: true, // Без вокала
      model: 'v3.5', // Последняя версия модели
    }),
  });

  if (!createResponse.ok) {
    const error = await createResponse.text();
    throw new Error(`Failed to create music generation: ${error}`);
  }

  const generation = await createResponse.json() as SunoGenerationResponse;

  // Ждём завершения генерации
  const result = await pollForMusicCompletion(generation.id, apiKey);

  const processingTime = Date.now() - startTime;

  if (!result.audio_url) {
    throw new Error('No audio URL in result');
  }

  return {
    audioUrl: result.audio_url,
    duration: result.duration || config.duration,
    title: result.title || title,
    processingTime,
  };
}

/**
 * Поллинг статуса генерации музыки
 */
async function pollForMusicCompletion(
  generationId: string,
  apiKey: string,
  maxAttempts = 45, // ~1.5 минуты
  intervalMs = 2000
): Promise<SunoGenerationResponse> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const response = await fetch(
      `${SUNO_API_BASE}/generations/${generationId}`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to check music generation status');
    }

    const status = await response.json() as SunoGenerationResponse;

    if (status.status === 'complete') {
      return status;
    }

    if (status.status === 'error') {
      throw new Error(status.error || 'Music generation failed');
    }

    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error('Music generation timed out');
}

// ============================================
// Fallback музыка
// ============================================

/**
 * Список предзаготовленных треков для fallback
 */
export const FALLBACK_TRACKS: Record<string, string> = {
  melancholy: '/fallback-music/melancholy.mp3',
  warm: '/fallback-music/warm.mp3',
  minimal: '/fallback-music/minimal.mp3',
  hope: '/fallback-music/hope.mp3',
  cinematic: '/fallback-music/cinematic.mp3',
};

/**
 * Возвращает fallback трек для пресета
 */
export function getFallbackTrack(preset: string): string {
  return FALLBACK_TRACKS[preset] || FALLBACK_TRACKS.melancholy;
}

// ============================================
// Генерация с fallback
// ============================================

/**
 * Генерирует музыку с автоматическим fallback
 */
export async function generateMusicWithFallback(
  options: MusicOptions
): Promise<MusicResult> {
  try {
    return await generateMusic(options);
  } catch (error) {
    console.warn('Suno generation failed, using fallback:', error);

    // Используем предзаготовленный трек
    const fallbackUrl = getFallbackTrack(options.config.preset);

    return {
      audioUrl: fallbackUrl,
      duration: options.config.duration,
      title: 'Fallback Track',
      processingTime: 0,
    };
  }
}

// ============================================
// Утилиты
// ============================================

/**
 * Проверяет доступность Suno API
 */
export async function checkSunoHealth(): Promise<boolean> {
  try {
    const apiKey = getApiKey();
    const response = await fetch(`${SUNO_API_BASE}/health`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Получает оставшиеся кредиты (если API поддерживает)
 */
export async function getSunoCredits(): Promise<number | null> {
  try {
    const apiKey = getApiKey();
    const response = await fetch(`${SUNO_API_BASE}/account`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });

    if (!response.ok) return null;

    const data = await response.json() as { credits?: number };
    return data.credits ?? null;
  } catch {
    return null;
  }
}
