import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  name: z.string().min(2),
  description: z.string().min(8),
  price: z.number().int().positive(),
  image: z.string().url(),
  category: z.string().min(2)
});

export async function GET() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = schema.parse(await request.json());
  const created = await prisma.product.create({ data: body });
  return NextResponse.json(created, { status: 201 });
}
