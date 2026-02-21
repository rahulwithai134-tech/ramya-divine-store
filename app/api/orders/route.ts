import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const createSchema = z.object({
  paymentId: z.string(),
  totalAmount: z.number().positive(),
  shipping: z.object({
    name: z.string(),
    phone: z.string(),
    address: z.string(),
    city: z.string(),
    state: z.string(),
    pincode: z.string()
  }),
  items: z.array(z.object({ productId: z.string(), quantity: z.number().int().positive() }))
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = createSchema.parse(await request.json());

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      paymentId: body.paymentId,
      totalAmount: body.totalAmount,
      shippingName: body.shipping.name,
      phone: body.shipping.phone,
      address: body.shipping.address,
      city: body.shipping.city,
      state: body.shipping.state,
      pincode: body.shipping.pincode,
      status: 'PAID',
      items: {
        create: body.items.map((item) => ({ productId: item.productId, quantity: item.quantity }))
      }
    }
  });
  return NextResponse.json(order, { status: 201 });
}

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, status } = await request.json();
  const order = await prisma.order.update({ where: { id }, data: { status } });
  return NextResponse.json(order);
}
