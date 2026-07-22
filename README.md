# Evently

**Expo event discovery app with favorites, detail views, and Stripe-ready checkout.**

## Summary

Evently is a TypeScript Expo Router app for browsing events, saving favorites, viewing details, and completing a checkout placeholder integrated with Stripe publishable keys via environment variables.

**Author:** [Albert Jin](https://github.com/albertjin222) (`albertjin222`)

## Stack

- Expo SDK 52 + Expo Router (file-based navigation)
- TypeScript
- TanStack Query (mock async data hooks)
- Stripe PaymentSheet (documented placeholder)

## Architecture

- **`app/`** — Expo Router screens: discover list, dynamic event detail, favorites, checkout
- **`src/data/`** — mock events + async fetch helpers simulating network latency
- **`src/hooks/`** — `useEvents`, `useEvent`, and `useFavorites` (TanStack Query style)
- **`src/components/`** — reusable `EventCard` with save + detail links
- **Tabs layout** — `_layout.tsx` wraps app in `QueryClientProvider`

## Project Structure

```
app/
├── _layout.tsx
├── index.tsx
├── favorites.tsx
├── checkout.tsx
└── event/[id].tsx
src/
├── components/EventCard.tsx
├── data/mockEvents.ts
└── hooks/
```

## Setup

```bash
cd evently
npm install
cp .env.example .env
npm start
```

Open in Expo Go or run `npm run ios` / `npm run android`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `EXPO_PUBLIC_API_BASE_URL` | Events API base URL |
| `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key for PaymentSheet |

## Stripe Integration Notes

The checkout screen documents where to mount `@stripe/stripe-react-native` PaymentSheet. Use a backend endpoint to create PaymentIntents; never embed secret keys in the client.

## License

MIT © Albert Jin
