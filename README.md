# emac-web — public website

Public website of **جمعية هدى المصطفى للأعمال الخيرية**, built with Next.js (App Router) and Tailwind CSS.
Arabic, right-to-left, using the green / gold identity of the Figma design.

| Page | Content |
| --- | --- |
| `/` | Hero (latest published caravan video/photo), totals of caravans / beneficiaries / volunteers, latest caravans, volunteer call to action |
| `/about` | Who we are, mission / goals / values / activities tabs |
| `/caravans` | Published caravans (paginated) |
| `/caravans/[id]` | One caravan: description, published photos (viewer), uploaded videos, YouTube / Facebook videos |
| `/volunteer` | Volunteer sign-up form → stored as a **pending** volunteer in emac-api until an admin approves it |

All data comes from the public endpoints of **emac-api** (no login):

- `GET /public/stats`
- `GET /public/caravans`, `GET /public/caravans/:id`, `GET /public/caravans/:id/media/:mediaId`
- `POST /public/volunteer-requests`

## Run

```bash
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL
npm install
npm run dev                  # http://localhost:3005
npm run build && npm start   # production
```

The API must allow the website's origin: add it to `ALLOWED_ORIGINS` in emac-api (the volunteer form posts from the browser).
Pages are regenerated at most every 60 seconds (`REVALIDATE` in `src/lib/api.ts`), so a newly published caravan shows up within a minute.

## Editing content

- Texts (about, mission, goals, values…): `src/lib/content.ts`
- Colours and font: `src/app/globals.css` (`@theme`) and `src/app/layout.tsx`
- Logo: `src/components/Logo.tsx` — put the logo at `public/logo.png` and swap the SVG mark for an `<img>`.
