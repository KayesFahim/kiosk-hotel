import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const reservation = await prisma.reservation.update({
      where: { id: params.id },
      data: {
        status: 'CHECKED_OUT',
        checkOutTime: new Date(),
      },
      include: {
        guest: true,
        room: {
          include: {
            roomType: true,
          },
        },
        payments: true,
      },
    });

    // Update room status to cleaning
    await prisma.room.update({
      where: { id: reservation.roomId },
      data: { status: 'CLEANING' },
    });

    return apiResponse({
      message: 'Check-out successful',
      reservation,
    });
  } catch (error) {
    console.error('Error checking out:', error);
    return apiError('Failed to check out', 500);
  }
}
