# ZayMarket

A mobile-friendly e-commerce starter built with Next.js, TypeScript and Supabase.

## Included in this first milestone

- Responsive storefront and product search
- Category filters
- Client-side cart preview
- Supabase product catalogue read integration
- Clearly labelled sample products when live data is unavailable

## Run locally

1. Install Node.js 20+ and npm.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and public anon/publishable key.
5. Run `npm run dev` and open http://localhost:3000.

## Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Never put a Supabase service-role or secret key in browser code.

## Production warning

This is a starter storefront, not a production-ready shop. Checkout, server-side order totals, stock validation/reservation, payment verification, customer authentication screens and admin tools must be implemented and tested before accepting real orders or payments.

The catalogue currently expects a `products` table with `id`, `name`, `price`, `is_active`, and optionally `description`, `category_id`. Adjust the mapping if your existing Supabase schema uses different names.
