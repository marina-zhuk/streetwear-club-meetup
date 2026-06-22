# Streetwear Club Meetup

Streetwear Club Meetup is a portfolio-ready Telegram Mini App style MVP designed for fashion and streetwear brands.

The project demonstrates how brands can build community engagement around meetups, drops, loyalty systems, referrals, and audience segmentation.

---

## Features

* Club onboarding
* Style profile quiz
* Meetups
* Product drops
* Loyalty points
* Referral system
* Admin dashboard
* Business proposal page
* localStorage persistence for demo state
* Telegram Mini App-ready UI structure

---

## Tech Stack

* Next.js
* TypeScript
* Tailwind CSS
* App Router
* localStorage

---

## Run Locally

Install dependencies:

```bash
npm install
```

Start development:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

## Build

```bash
npm run build
```

---

## Environment Variables

Copy:

```bash
cp .env.example .env.local
```

Fill values if needed.

Required public demo values:

```txt
NEXT_PUBLIC_APP_NAME
NEXT_PUBLIC_PUBLIC_APP_TITLE
NEXT_PUBLIC_CONTACT_TELEGRAM
```

Optional future server-only value:

```txt
TELEGRAM_BOT_TOKEN
```

Do not commit real bot tokens or secrets.

`TELEGRAM_BOT_TOKEN` must stay server-side only. Do not expose it through
`NEXT_PUBLIC_*` variables or frontend components.

---

## Routes

```txt
/
/onboarding
/meetups
/drops
/club
/invite
/admin
/proposal
```

---

## Project Structure

```txt
src/app                 App Router pages
src/components          reusable product UI components
src/data                typed mock data
src/hooks               localStorage state helpers
public                  static portfolio/demo assets
```

Key data files:

```txt
src/data/meetups.ts
src/data/drops.ts
src/data/perks.ts
src/data/quiz.ts
src/data/adminMetrics.ts
```

Key localStorage state:

```txt
member profile
quiz result
points
interested meetups
saved meetups
interested drops
early access drops
referral count
```

---

## Deployment

Deploy to:

* Vercel

Build must pass before deployment.

Recommended Vercel flow:

```bash
npm run build
npx vercel
```

For production:

```bash
npx vercel --prod
```

---

## Notes

This project uses mock data and localStorage.

No real payments.

No real database.

No real brand assets.

No frontend bot token usage.

Suitable for portfolio, demos, and future client adaptation.
