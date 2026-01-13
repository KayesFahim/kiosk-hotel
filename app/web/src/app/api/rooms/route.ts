import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');

    const where = status ? { status: status as any } : {};

    const rooms = await prisma.room.findMany({
      where,
      include: {
        roomType: true,
      },
      orderBy: {
        roomNumber: 'asc',
      },
    });

    return apiResponse(rooms);
  } catch (error) {
    console.error('Error fetching rooms:', error);
    return apiError('Failed to fetch rooms', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const room = await prisma.room.create({
      data: body,
      include: {
        roomType: true,
      },
    });

    return apiResponse(room, 201);
  } catch (error) {
    console.error('Error creating room:', error);
    return apiError('Failed to create room', 500);
  }
}
