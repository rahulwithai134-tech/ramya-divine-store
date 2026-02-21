import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { authOptions } from '@/lib/auth';
import { razorpay } from '@/lib/razorpay';

const schema = z.object({ amount: z.number().positive() });

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { amount } = schema.parse(await request.json());
  const order = await razorpay.orders.create({ amount: amount * 100, currency: 'INR', payment_capture: true });
  return NextResponse.json(order);
}
