import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET() {
  try {
    const guests = await prisma.guest.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 100,
    });

    return apiResponse(guests);
  } catch (error) {
    console.error('Error fetching guests:', error);
    return apiError('Failed to fetch guests', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const guest = await prisma.guest.create({
      data: body,
    });

    return apiResponse(guest, 201);
  } catch (error) {
    console.error('Error creating guest:', error);
    return apiError('Failed to create guest', 500);
  }
}
