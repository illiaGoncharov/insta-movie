import { NextRequest, NextResponse } from 'next/server';
import { checkReplicateHealth } from '@/services/replicate';
import { checkLumaHealth } from '@/services/luma';
import { checkSunoHealth } from '@/services/suno';

export const runtime = 'nodejs';

interface HealthStatus {
  replicate: boolean;
  luma: boolean;
  suno: boolean;
  overall: boolean;
}

export async function GET(
  _request: NextRequest
): Promise<NextResponse<HealthStatus>> {
  // Проверяем все сервисы параллельно
  const [replicateOk, lumaOk, sunoOk] = await Promise.all([
    checkReplicateHealth().catch(() => false),
    checkLumaHealth().catch(() => false),
    checkSunoHealth().catch(() => false),
  ]);

  const status: HealthStatus = {
    replicate: replicateOk,
    luma: lumaOk,
    suno: sunoOk,
    overall: replicateOk && lumaOk && sunoOk,
  };

  return NextResponse.json(status);
}
