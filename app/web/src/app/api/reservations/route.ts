import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');

    const where = status ? { status: status as any } : {};

    const reservations = await prisma.reservation.findMany({
      where,
      include: {
        guest: true,
        room: {
          include: {
            roomType: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 50,
    });

    return apiResponse(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    return apiError('Failed to fetch reservations', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const reservation = await prisma.reservation.create({
      data: {
        ...body,
        confirmationCode: generateConfirmationCode(),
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

    return apiResponse(reservation, 201);
  } catch (error) {
    console.error('Error creating reservation:', error);
    return apiError('Failed to create reservation', 500);
  }
}

function generateConfirmationCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'CONF-';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
