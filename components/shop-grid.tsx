'use client';

import { useMemo, useState } from 'react';

import { ProductCard } from '@/components/product-card';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  createdAt: string;
};

export function ShopGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sort, setSort] = useState('newest');

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const filtered = useMemo(() => {
    const sorted = [...products]
      .filter((p) => (category === 'All' ? true : p.category === category))
      .filter((p) => p.price <= maxPrice)
      .sort((a, b) => {
        if (sort === 'low') return a.price - b.price;
        if (sort === 'high') return b.price - a.price;
        return +new Date(b.createdAt) - +new Date(a.createdAt);
      });
    return sorted;
  }, [category, maxPrice, products, sort]);

  return (
    <div className="container-shell py-10">
      <div className="mb-8 grid gap-4 rounded-2xl border border-black/5 p-4 sm:grid-cols-3">
        <select className="rounded-lg border p-2" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <input type="range" min={500} max={10000} step={100} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} />
        <select className="rounded-lg border p-2" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="low">Price low-high</option>
          <option value="high">Price high-low</option>
        </select>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
