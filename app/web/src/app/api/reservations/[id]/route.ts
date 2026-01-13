import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const reservation = await prisma.reservation.findUnique({
      where: { id: params.id },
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

    if (!reservation) {
      return apiError('Reservation not found', 404);
    }

    return apiResponse(reservation);
  } catch (error) {
    console.error('Error fetching reservation:', error);
    return apiError('Failed to fetch reservation', 500);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const reservation = await prisma.reservation.update({
      where: { id: params.id },
      data: body,
      include: {
        guest: true,
        room: {
          include: {
            roomType: true,
          },
        },
      },
    });

    return apiResponse(reservation);
  } catch (error) {
    console.error('Error updating reservation:', error);
    return apiError('Failed to update reservation', 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.reservation.delete({
      where: { id: params.id },
    });

    return apiResponse({ message: 'Reservation deleted successfully' });
  } catch (error) {
    console.error('Error deleting reservation:', error);
    return apiError('Failed to delete reservation', 500);
  }
}
