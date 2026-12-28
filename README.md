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

## Videos on the computer

In `src/data/lists.json`, add a film to a list with its YouTube link, title and channel. The first film in a mood plays on the computer. You can also put your own `.mp4` in `public/videos/` and write `/videos/name.mp4`. An empty value leaves the screen saying there's no video yet.

## Sign-in

Set these in Vercel (and in `.env.local` when running locally). Both are public values.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

In Supabase, turn on the providers you want under Authentication, and add `https://<your site>/login` to the allowed redirect URLs. The login page only enables the providers that are switched on.
