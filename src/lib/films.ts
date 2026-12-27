import data from "../data/films.json";

export const MOODS = [
  { slug: "dinners-ready", name: "Dinner's Ready", pitch: "Done before your plate is. 10 to 15 minutes.", claim: "NOW WITH 0% SCROLLING", cta: "Serve it up", bg: "bg-tomato", minutes: [10, 15] },
  { slug: "cant-sleep", name: "Can't Sleep", pitch: "For the hours when the ceiling gets boring.", claim: "DOCTORS ARE ASLEEP", cta: "Stay up", bg: "bg-royal", minutes: [1, 19] },
  { slug: "need-a-cry", name: "Need A Cry", pitch: "Side effects may include crying.", claim: "TISSUES NOT INCLUDED", cta: "Let it out", bg: "bg-bluesky", minutes: [1, 19] },
  { slug: "freak-me-out", name: "Freak Me Out", pitch: "Lights off at your own risk.", claim: "DO NOT WATCH ALONE*", cta: "Scare me", bg: "bg-hotpink", minutes: [1, 19] },
  { slug: "make-me-laugh", name: "Make Me Laugh", pitch: "Comedy sketches, factory fresh.", claim: "SNORT GUARANTEED*", cta: "Tickle me", bg: "bg-acid", minutes: [1, 19] },
] as const;

export type Mood = (typeof MOODS)[number];
export type MoodSlug = Mood["slug"];

export type Film = {
  id: string;
  slug: string;
  title: string;
  runtimeMinutes: number;
  mood: MoodSlug;
  blurb: string;
  youtubeId: string;
  isPlaceholder: boolean;
};

export const FILMS = data as Film[];

export const getMood = (slug: string) => MOODS.find((m) => m.slug === slug);
export const getFilm = (slug: string) => FILMS.find((f) => f.slug === slug);
export const filmsInMood = (mood: MoodSlug) => FILMS.filter((f) => f.mood === mood);

export function nextInMood(film: Film): Film | undefined {
  const list = filmsInMood(film.mood);
  if (list.length < 2) return undefined;
  return list[(list.findIndex((f) => f.id === film.id) + 1) % list.length];
}
