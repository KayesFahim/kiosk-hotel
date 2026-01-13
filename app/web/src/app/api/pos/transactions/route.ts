import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function GET() {
  try {
    const transactions = await prisma.pOSTransaction.findMany({
      include: {
        items: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 100,
    });

    return apiResponse(transactions);
  } catch (error) {
    console.error('Error fetching POS transactions:', error);
    return apiError('Failed to fetch POS transactions', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const transaction = await prisma.pOSTransaction.create({
      data: body,
      include: {
        items: true,
      },
    });

    return apiResponse(transaction, 201);
  } catch (error) {
    console.error('Error creating POS transaction:', error);
    return apiError('Failed to create POS transaction', 500);
  }
}
