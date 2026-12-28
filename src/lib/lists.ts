import data from "../data/lists.json";
import { MOODS } from "./films";

/** The five moods, plus lists that are not moods on the computer. */
export const LISTS = [
  ...MOODS,
  { slug: "sapphic", name: "Sapphic", pitch: "Girls who like girls, in under twenty minutes.", note: "she likes her" },
] as const;

export type ListSlug = (typeof LISTS)[number]["slug"];
export type ListFilm = { url: string; title: string; channel: string; minutes: number };

export const getList = (slug: string) => LISTS.find((l) => l.slug === slug);
export const filmsInList = (slug: ListSlug): ListFilm[] => data[slug];
