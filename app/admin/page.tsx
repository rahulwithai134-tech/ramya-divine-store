import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { AdminPanel } from '@/components/admin-panel';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'ADMIN') redirect('/');

  const [products, orders] = await Promise.all([
    prisma.product.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' } })
  ]);

  return <AdminPanel products={products} orders={orders} />;
}
