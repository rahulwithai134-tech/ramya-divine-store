'use client';

import { FormEvent, useState } from 'react';

export function AdminPanel({ products, orders }: { products: any[]; orders: any[] }) {
  const [form, setForm] = useState({ name: '', description: '', price: 0, image: '', category: '' });

  const addProduct = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    location.reload();
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/orders', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    location.reload();
  };

  return (
    <div className="container-shell py-10 space-y-10">
      <section>
        <h2 className="text-2xl font-semibold">Add product</h2>
        <form className="mt-4 grid max-w-2xl gap-3" onSubmit={addProduct}>
          {['name', 'description', 'image', 'category'].map((field) => (
            <input key={field} required className="rounded border p-2" placeholder={field}
              onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))} />
          ))}
          <input required type="number" className="rounded border p-2" placeholder="price"
            onChange={(e) => setForm((prev) => ({ ...prev, price: +e.target.value }))} />
          <button className="btn-primary" type="submit">Save product</button>
        </form>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Products</h2>
        <div className="mt-4 space-y-2">
          {products.map((product) => (
            <div key={product.id} className="rounded border p-3 flex justify-between">
              <span>{product.name}</span>
              <button className="text-red-500" onClick={async () => {
                await fetch(`/api/products/${product.id}`, { method: 'DELETE' });
                location.reload();
              }}>Delete</button>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Orders</h2>
        <div className="mt-4 space-y-2">
          {orders.map((order) => (
            <div key={order.id} className="rounded border p-3 flex justify-between items-center">
              <span>{order.id.slice(-8)} · {order.status}</span>
              <select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)} className="rounded border p-2">
                {['PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
