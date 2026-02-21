'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';

type ProductCardProps = {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.article whileHover={{ y: -4 }} className="overflow-hidden rounded-2xl border border-black/5 bg-white p-3">
      <Link href={`/product/${product.id}`}>
        <Image src={product.image} alt={product.name} width={600} height={600} className="h-60 w-full rounded-xl object-cover" />
      </Link>
      <div className="pt-3">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="mt-1 text-sm text-black/70">{formatINR(product.price)}</p>
        <button
          className="btn-primary mt-3 w-full"
          onClick={() => addItem({ id: product.id, name: product.name, image: product.image, price: product.price })}
        >
          Add to cart
        </button>
      </div>
    </motion.article>
  );
}
