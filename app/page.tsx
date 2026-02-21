import { ProductCard } from '@/components/product-card';
import { prisma } from '@/lib/prisma';

export default async function HomePage() {
  const featured = await prisma.product.findMany({ take: 4, orderBy: { createdAt: 'desc' } });
  const arrivals = await prisma.product.findMany({ skip: 4, take: 4, orderBy: { createdAt: 'desc' } });

  return (
    <div className="container-shell py-10">
      <section className="rounded-3xl bg-[#faf8f2] p-10">
        <p className="text-sm uppercase tracking-[0.2em] text-black/60">Modern Spiritual Jewellery</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight">Minimal pieces for mindful everyday style.</h1>
        <p className="mt-3 text-black/70">Premium spiritual jewellery crafted for India&apos;s modern generation.</p>
        <a className="btn-primary mt-6 inline-block" href="/shop">Explore featured collection</a>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Featured Products</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">New Arrivals</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {arrivals.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section id="about" className="mt-16 rounded-2xl border border-black/5 p-8 text-center">
        <p className="text-xl font-medium">Connecting Gen-Z with Spirituality through Modern Jewellery</p>
      </section>
    </div>
  );
}
