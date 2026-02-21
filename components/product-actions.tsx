'use client';

import { useRouter } from 'next/navigation';

import { useCartStore } from '@/store/cart-store';

export function ProductActions({ product }: { product: { id: string; name: string; image: string; price: number } }) {
  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();

  return (
    <div className="mt-6 flex gap-3">
      <button className="btn-primary" onClick={() => addItem(product)}>Add to cart</button>
      <button
        className="btn-outline"
        onClick={() => {
          addItem(product);
          router.push('/checkout');
        }}
      >
        Buy now
      </button>
    </div>
  );
}
