'use client';

import { useSession } from 'next-auth/react';
import { FormEvent, useState } from 'react';

type Review = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: { name: string | null };
};

export function Reviews({ productId, initialReviews }: { productId: string; initialReviews: Review[] }) {
  const { data } = useSession();
  const [reviews, setReviews] = useState(initialReviews);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, rating, comment })
    });
    if (res.ok) {
      const review = await res.json();
      setReviews((prev) => [review, ...prev]);
      setComment('');
    }
  };

  return (
    <div className="mt-10">
      <h3 className="text-xl font-semibold">Reviews</h3>
      {data?.user && (
        <form onSubmit={submit} className="mt-4 space-y-2 rounded-xl border p-4">
          <select value={rating} onChange={(e) => setRating(+e.target.value)} className="rounded border p-2">
            {[5, 4, 3, 2, 1].map((v) => <option key={v} value={v}>{v} Stars</option>)}
          </select>
          <textarea className="w-full rounded border p-2" value={comment} onChange={(e) => setComment(e.target.value)} required />
          <button className="btn-primary" type="submit">Add review</button>
        </form>
      )}
      <div className="mt-4 space-y-3">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-xl border p-4">
            <p className="text-sm font-semibold">{review.user.name ?? 'Customer'} · {review.rating}/5</p>
            <p className="text-sm text-black/70">{review.comment}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
