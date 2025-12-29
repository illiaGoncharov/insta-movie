import { NextRequest, NextResponse } from 'next/server';
import { animateImage } from '@/services/luma';
import { generateAnimationPrompt } from '@/lib/prompts';
import type { PresetId, AspectRatio, ApiResponse, AnimateResponse } from '@/types';

export const runtime = 'nodejs';
export const maxDuration = 120; // секунды

interface AnimateRequestBody {
  imageUrl: string;
  preset: PresetId;
  aspectRatio?: AspectRatio;
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<AnimateResponse>>> {
  try {
    const body = (await request.json()) as AnimateRequestBody;
    const { imageUrl, preset, aspectRatio = '9:16' } = body;

    // Валидация
    if (!imageUrl) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_IMAGE_URL',
            message: 'Image URL is required',
          },
        },
        { status: 400 }
      );
    }

    // Генерируем промпт для анимации
    const prompt = generateAnimationPrompt(preset);

    // Создаём анимацию
    const result = await animateImage({
      imageUrl,
      prompt,
      aspectRatio,
    });

    return NextResponse.json({
      success: true,
      data: {
        videoUrl: result.videoUrl,
        duration: result.duration,
      },
    });
  } catch (error) {
    console.error('Animate error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'ANIMATE_FAILED',
          message: 'Failed to animate image',
          details: errorMessage,
        },
      },
      { status: 500 }
    );
  }
}
