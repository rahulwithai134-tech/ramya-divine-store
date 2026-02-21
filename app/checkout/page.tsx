'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { FormEvent, useEffect, useState } from 'react';

import { formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { status } = useSession();
  const router = useRouter();
  const { items, clear } = useCartStore();
  const [loading, setLoading] = useState(false);
  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/');
  }, [router, status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const shipping = Object.fromEntries(formData.entries());

    const orderRes = await fetch('/api/create-razorpay-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: total })
    });
    const order = await orderRes.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: 'INR',
      name: 'The Ramya Divine Store',
      order_id: order.id,
      handler: async function (response: any) {
        await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...response, shipping, items, totalAmount: total })
        });
        clear();
        router.push('/success');
      }
    };

    new window.Razorpay(options).open();
    setLoading(false);
  };

  if (status === 'loading') return <div className="container-shell py-10">Loading...</div>;

  return (
    <div className="container-shell py-10">
      <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      <h1 className="text-3xl font-semibold">Checkout</h1>
      <form className="mt-6 grid gap-3 max-w-xl" onSubmit={onSubmit}>
        {['name', 'phone', 'address', 'city', 'state', 'pincode'].map((field) => (
          <input key={field} name={field} required placeholder={field[0].toUpperCase() + field.slice(1)} className="rounded-lg border p-3" />
        ))}
        <button className="btn-primary" disabled={loading} type="submit">
          {loading ? 'Processing...' : `Pay ${formatINR(total)} with Razorpay`}
        </button>
      </form>
    </div>
  );
}
