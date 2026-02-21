import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { LogoutButton } from '@/components/logout-button';
import { authOptions } from '@/lib/auth';
import { formatINR } from '@/lib/utils';
import { prisma } from '@/lib/prisma';

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect('/');

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container-shell py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">My Orders</h1>
        <LogoutButton />
      </div>
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <article key={order.id} className="rounded-2xl border p-4">
            <p className="font-medium">Order #{order.id.slice(-8)} · {order.status}</p>
            <p className="text-sm text-black/70">{formatINR(order.totalAmount)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
