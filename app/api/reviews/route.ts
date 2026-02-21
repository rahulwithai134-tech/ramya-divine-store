import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  productId: z.string(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(2)
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = schema.parse(await request.json());
  const review = await prisma.review.upsert({
    where: { userId_productId: { userId: session.user.id, productId: body.productId } },
    update: { rating: body.rating, comment: body.comment },
    create: { ...body, userId: session.user.id },
    include: { user: { select: { name: true } } }
  });

  return NextResponse.json(review);
}
