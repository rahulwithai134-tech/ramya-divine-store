import { ShopGrid } from '@/components/shop-grid';
import { prisma } from '@/lib/prisma';

export default async function ShopPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
  return <ShopGrid products={products.map((p) => ({ ...p, createdAt: p.createdAt.toISOString() }))} />;
}
