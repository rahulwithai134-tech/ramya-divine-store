'use client';

import Image from 'next/image';
import Link from 'next/link';

import { formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <div className="container-shell py-10">
      <h1 className="text-3xl font-semibold">Cart</h1>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <article key={item.id} className="flex items-center gap-4 rounded-xl border p-4">
            <Image src={item.image} alt={item.name} width={100} height={100} className="h-20 w-20 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-black/70">{formatINR(item.price)}</p>
            </div>
            <input
              className="w-16 rounded border p-2"
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, +e.target.value)}
            />
            <button className="text-sm text-red-500" onClick={() => removeItem(item.id)}>Remove</button>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-xl border p-4">
        <p className="font-medium">Total: {formatINR(total)}</p>
        <Link href="/checkout" className="btn-primary mt-4 inline-block">Checkout</Link>
      </div>
    </div>
  );
}
