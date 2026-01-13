import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');

    // Simple availability check - in production, this would be more complex
    const availableRooms = await prisma.room.findMany({
      where: {
        status: 'AVAILABLE',
      },
      include: {
        roomType: true,
      },
    });

    return apiResponse({
      checkIn,
      checkOut,
      rooms: availableRooms,
    });
  } catch (error) {
    console.error('Error fetching available rooms:', error);
    return apiError('Failed to fetch available rooms', 500);
  }
}
