# X3X

Pick a mood, watch a great short film or comedy sketch, leave a one-line review.

## Run it

```bash
npm install
npm run dev
```

`npm test`, `npm run typecheck`, `npm run lint` and `npm run build` should all pass.

## Where things are

- Site name: `src/lib/site.ts`
- Placeholder films: `src/data/films.json` (no YouTube IDs on purpose)

## Stages

1. **Design (done):** home, mood pages, film page. No database. Stickers, reviews and lists are previews that save nothing.
2. Supabase, the real player, the admin page, moods and weekly drops.
3. Sign-in, stickers, reviews, lists and profiles.
4. Following, friends feed, leaderboard, moderation, privacy tools, deploy.
