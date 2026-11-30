# Sahay — Valsad house help

Pronto-style on-demand home help for **Valsad**. Customer + Pro in one Expo app.

## Brand & UI

- **Brand:** Sahay  
- **Look:** Forest teal + amber accents, Fraunces + Outfit  
- **Flow:** Phone OTP → browse services → book → track (mock) / Pro accept jobs

## Run the app

```bash
cd apps/mobile
npm install
npx expo start
```

## Structure

- `apps/mobile/app` — Expo Router screens (auth, customer, pro)
- `apps/mobile/src/theme` — colors, type, spacing
- `apps/mobile/src/components` — UI primitives
- `apps/mobile/src/constants` — services & Valsad zones
