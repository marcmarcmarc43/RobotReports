# Robot Reports

A public reporting tool for sidewalk delivery robot encounters. Residents document what they saw, experienced, or were affected by — building a long-term record that doesn't currently exist in any city's 311 system.

**Live site:** [robot-reports.org](https://robot-reports.org)
**Status:** Phase 1 — Jersey City pilot

---

## What this is

Sidewalk delivery robots from Serve, Coco, Avride, Starship, and others now operate in dozens of US cities. There's no public infrastructure for documenting how these systems behave in shared public space. Robot Reports is a neutral broker: anyone can submit a short report about an encounter, and the resulting dataset is useful to cities writing policy, operators improving their products, disability advocates pressing for accessibility, and researchers studying urban autonomy.

This is civic infrastructure, not a complaint platform. Neutral observations, positive deliveries, and incidents are all welcome.

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org/) with App Router and TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Backend:** [Supabase](https://supabase.com/) (Postgres + Storage)
- **Hosting:** [Vercel](https://vercel.com/)
- **License:** MIT

## Local development

Prerequisites: Node.js 20.9 or later.

```bash
# 1. Clone
git clone https://github.com/marcmarcmarc43/robot-reports.git
cd robot-reports

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase project URL and anon key

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the form.

## Database setup

Before the form will work, you need to set up the Supabase backend:

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. In the Supabase dashboard, go to **SQL Editor** and run the contents of [`schema.sql`](./schema.sql).
3. Go to **Storage**, create a new bucket called `report-photos`, set it to public, with a 10MB file size limit and image MIME types only.
4. Copy your project URL and `anon` public key from **Settings → API** into your `.env.local`.

## Deployment

This project is set up for one-click deployment to Vercel:

1. Push to your GitHub repo.
2. In Vercel, import the repo as a new project.
3. Add the two environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`) in project settings.
4. Deploy.

Custom domain setup is in Vercel project settings under Domains.

## Moderation

In Phase 1, reports go to the database with `reviewed = false` and `approved = false`. To moderate:

1. Open Supabase Dashboard → Table Editor → `reports`.
2. Filter by `reviewed = false`.
3. For each row: review the photo and notes, set `operator` and `city` based on the photo, then set `reviewed = true` and `approved = true` (or just `reviewed = true` if rejecting).

A proper moderation dashboard arrives in Phase 2.

## Contributing

Contributions welcome. See [`PROJECT_BIBLE.md`](./PROJECT_BIBLE.md) for the full project plan and roadmap, or open an issue.

If you spot a security issue, please email instead of opening a public issue.

## License

[MIT](./LICENSE) — anyone can use, modify, and distribute this code, including commercially, with attribution.
