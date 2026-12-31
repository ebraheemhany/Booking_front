# Masar

Travel booking site for Egypt: limousines, airport fast track and hotel stays, in seven languages, with an AI assistant that helps you book.

[![Masar home page](https://raw.githubusercontent.com/ebraheemhany/ebraheemhany/main/assets/masar.webp)](https://masar-olive.vercel.app/en)

**[Open the live site](https://masar-olive.vercel.app/en)**

## What it does

- **AI assistant:** built on the Gemini API with function calling. It fills in the trip search, recommends hotels and rooms, opens the right page, and replies in the language you write in.
- **Limousine booking:** trip search with airport and place lookup, a route map, trip details and checkout.
- **Fast track and stays:** airport packages, hotel search, rooms and confirmation pages.
- **Seven languages:** Arabic (default, RTL), English, Russian, German, Spanish, Ukrainian and Polish, with prices converted between currencies.

This is a front-end project: cars and hotels are sample data, and online card payment isn't connected to a payment gateway.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Redux Toolkit, TanStack Query, React Hook Form, Zod, next-intl, Leaflet with OpenStreetMap, Gemini API.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
```

| Variable | What it is |
| --- | --- |
| `GEMINI_API_KEY` | Needed for the assistant |
| `NEXT_PUBLIC_API_URL` | Auth API. Leave empty to run without sign-in |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for SEO and share images |
| `DEEPL_API_KEY` | Only for `npm run translate` |

## Where things live

| Path | Contents |
| --- | --- |
| `app/[locale]/feature` | Limousine, fast track, stays, bookings, auth |
| `app/api/agent` | The assistant and its tools |
| `component_items` | Components, grouped by feature |
| `store` | Redux slices for searches, bookings and profile |
| `i18n/messages` | Text for each language |
