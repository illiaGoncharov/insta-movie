import { NextRequest, NextResponse } from 'next/server';
import { stylizeImage } from '@/services/replicate';
import { generateStylizationPrompt } from '@/lib/prompts';
import type { PresetId, ApiResponse, StylizeResponse } from '@/types';

export const runtime = 'nodejs';
export const maxDuration = 60; // секунды (Vercel Pro/Enterprise)

interface StylizeRequestBody {
  imageUrl: string;
  preset: PresetId;
  quality?: 'high' | 'medium' | 'fast';
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<StylizeResponse>>> {
  try {
    const body = (await request.json()) as StylizeRequestBody;
    const { imageUrl, preset, quality = 'medium' } = body;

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

    // Генерируем промпт для выбранного пресета
    const prompt = generateStylizationPrompt(preset);

    // Стилизуем изображение
    const result = await stylizeImage({
      imageUrl,
      prompt,
      quality,
    });

    return NextResponse.json({
      success: true,
      data: {
        imageUrl: result.imageUrl,
        processingTime: result.processingTime,
      },
    });
  } catch (error) {
    console.error('Stylize error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'STYLIZE_FAILED',
          message: 'Failed to stylize image',
          details: errorMessage,
        },
      },
      { status: 500 }
    );
  }
}
