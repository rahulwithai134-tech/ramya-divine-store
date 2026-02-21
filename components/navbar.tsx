'use client';

import { ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';

import { useCartStore } from '@/store/cart-store';

export function Navbar() {
  const count = useCartStore((s) => s.items.reduce((acc, item) => acc + item.quantity, 0));
  const { data } = useSession();

  return (
    <header className="border-b border-black/5 bg-white/95 backdrop-blur">
      <nav className="container-shell flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">The Ramya Divine Store</Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/shop">Shop</Link>
          <Link href="/#about">About</Link>
          <Link href="/cart" className="relative">
            <ShoppingCart size={18} />
            {count > 0 && <span className="absolute -right-3 -top-2 rounded-full bg-accent px-1.5 text-xs">{count}</span>}
          </Link>
          {data?.user ? (
            <button onClick={() => signOut()} className="flex items-center gap-2"><User size={18} />Logout</button>
          ) : (
            <button onClick={() => signIn('google')} className="flex items-center gap-2"><User size={18} />Login</button>
          )}
        </div>
      </nav>
    </header>
  );
}
