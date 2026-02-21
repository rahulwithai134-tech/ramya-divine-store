# The Ramya Divine Store

Production-ready ecommerce platform for modern spiritual jewellery in India.

## Stack
- Next.js 14 App Router + TypeScript + Tailwind + Framer Motion
- Prisma + PostgreSQL
- NextAuth (Google OAuth)
- Razorpay (prepaid only)
- Zustand state management

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill credentials.
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run dev`

## Features
- Minimal premium storefront with featured and new arrivals
- Shop filters/sorting and detailed product pages
- Cart and checkout with Google login requirement
- Razorpay order creation + HMAC signature verification
- User account dashboard with order history
- Admin dashboard for products and order status management
- Reviews by authenticated users
- Secure API validation with zod and role-based admin controls

## Vercel deployment
- Add all environment variables from `.env.example` in Vercel project settings.
- Set up PostgreSQL and run Prisma migrations.
