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
        status: 'CHECKED_IN',
        checkInTime: new Date(),
        accessCode: generateAccessCode(),
      },
      include: {
        guest: true,
        room: {
          include: {
            roomType: true,
          },
        },
      },
    });

    // Update room status
    await prisma.room.update({
      where: { id: reservation.roomId },
      data: { status: 'OCCUPIED' },
    });

    return apiResponse({
      message: 'Check-in successful',
      reservation,
      accessCode: reservation.accessCode,
    });
  } catch (error) {
    console.error('Error checking in:', error);
    return apiError('Failed to check in', 500);
  }
}

function generateAccessCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
