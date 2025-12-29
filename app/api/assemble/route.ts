import { NextRequest, NextResponse } from 'next/server';
import type { AspectRatio, ApiResponse, AssembleResponse } from '@/types';

export const runtime = 'nodejs';
export const maxDuration = 60; // секунды

interface AssembleRequestBody {
  videoSegments: string[];
  audioUrl: string;
  format: AspectRatio;
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<AssembleResponse>>> {
  try {
    const body = (await request.json()) as AssembleRequestBody;
    const { videoSegments, audioUrl, format } = body;

    // Валидация
    if (!videoSegments || videoSegments.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_SEGMENTS',
            message: 'Video segments are required',
          },
        },
        { status: 400 }
      );
    }

    if (!audioUrl) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_AUDIO',
            message: 'Audio URL is required',
          },
        },
        { status: 400 }
      );
    }

    // TODO: Реализовать сборку через FFmpeg
    // В Vercel Serverless это потребует использования @ffmpeg/ffmpeg (WASM)
    // или отдельного сервиса для обработки видео

    // Заглушка для демонстрации
    const mockResult: AssembleResponse = {
      videoUrl: 'https://example.com/result.mp4',
      downloadUrl: 'https://example.com/download/result.mp4',
      thumbnailUrl: 'https://example.com/thumbnail.jpg',
      duration: 60,
      size: 15 * 1024 * 1024, // 15MB
    };

    return NextResponse.json({
      success: true,
      data: mockResult,
    });
  } catch (error) {
    console.error('Assemble error:', error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'ASSEMBLE_FAILED',
          message: 'Failed to assemble video',
          details: errorMessage,
        },
      },
      { status: 500 }
    );
  }
}
