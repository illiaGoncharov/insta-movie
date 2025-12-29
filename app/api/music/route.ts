import { NextRequest, NextResponse } from 'next/server';
import { generateMusicWithFallback } from '@/services/suno';
import type { PresetId, ApiResponse, MusicResponse } from '@/types';

export const runtime = 'nodejs';
export const maxDuration = 90; // секунды

interface MusicRequestBody {
  preset: PresetId;
  duration: number;
  photoCount: number;
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<MusicResponse>>> {
  try {
    const body = (await request.json()) as MusicRequestBody;
    const { preset, duration, photoCount } = body;

    // Валидация
    if (!preset) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_PRESET',
            message: 'Preset is required',
          },
        },
        { status: 400 }
      );
    }

    if (!duration || duration < 15 || duration > 180) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_DURATION',
            message: 'Duration must be between 15 and 180 seconds',
          },
        },
        { status: 400 }
      );
    }

    // Генерируем музыку
    const result = await generateMusicWithFallback({
      config: {
        preset,
        duration,
        photoCount: photoCount || 10,
      },
      title: `Memoria - ${preset}`,
    });

    return NextResponse.json({
      success: true,
      data: {
        audioUrl: result.audioUrl,
        duration: result.duration,
      },
    });
  } catch (error) {
    console.error('Music generation error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'MUSIC_FAILED',
          message: 'Failed to generate music',
          details: errorMessage,
        },
      },
      { status: 500 }
    );
  }
}
