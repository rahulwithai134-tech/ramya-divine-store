import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { authOptions } from '@/lib/auth';
import { verifyRazorpaySignature } from '@/lib/razorpay';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
  shipping: z.object({
    name: z.string(),
    phone: z.string(),
    address: z.string(),
    city: z.string(),
    state: z.string(),
    pincode: z.string()
  }),
  items: z.array(z.object({ id: z.string(), quantity: z.number().int().positive() })),
  totalAmount: z.number().positive()
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = schema.parse(await request.json());
  const valid = verifyRazorpaySignature({
    orderId: body.razorpay_order_id,
    paymentId: body.razorpay_payment_id,
    signature: body.razorpay_signature
  });

  if (!valid) return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      paymentId: body.razorpay_payment_id,
      totalAmount: body.totalAmount,
      status: 'PAID',
      shippingName: body.shipping.name,
      phone: body.shipping.phone,
      address: body.shipping.address,
      city: body.shipping.city,
      state: body.shipping.state,
      pincode: body.shipping.pincode,
      items: {
        create: body.items.map((item) => ({ productId: item.id, quantity: item.quantity }))
      }
    }
  });

  return NextResponse.json({ ok: true, orderId: order.id });
}
