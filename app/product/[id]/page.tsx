import Image from 'next/image';
import { notFound } from 'next/navigation';

import { ProductActions } from '@/components/product-actions';
import { Reviews } from '@/components/reviews';
import { formatINR } from '@/lib/utils';
import { prisma } from '@/lib/prisma';

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) return notFound();

  const reviews = await prisma.review.findMany({
    where: { productId: params.id },
    include: { user: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container-shell py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <Image src={product.image} alt={product.name} width={900} height={900} className="w-full rounded-3xl object-cover" />
        <div>
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="mt-2 text-xl text-black/70">{formatINR(product.price)}</p>
          <p className="mt-4 text-black/75">{product.description}</p>
          <ProductActions product={product} />
        </div>
      </div>
      <Reviews
        productId={product.id}
        initialReviews={reviews.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }))}
      />
    </div>
  );
}
