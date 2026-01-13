import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET() {
  try {
    const channels = await prisma.oTAChannel.findMany({
      orderBy: {
        provider: 'asc',
      },
    });

    return apiResponse(channels);
  } catch (error) {
    console.error('Error fetching OTA channels:', error);
    return apiError('Failed to fetch OTA channels', 500);
  }
}
