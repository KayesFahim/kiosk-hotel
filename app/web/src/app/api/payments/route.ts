import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // In production, integrate with Stripe here
    const payment = await prisma.payment.create({
      data: {
        ...body,
        status: 'PENDING',
      },
    });

    return apiResponse({
      payment,
      clientSecret: 'mock_client_secret_' + payment.id,
    }, 201);
  } catch (error) {
    console.error('Error creating payment:', error);
    return apiError('Failed to create payment', 500);
  }
}
