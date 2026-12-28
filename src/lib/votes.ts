"use client";

/** 1 is liked, -1 is not for me. Kept in this browser only until accounts arrive. */
export type Votes = Record<string, 1 | -1 | undefined>;

const KEY = "x3x-votes";
const listeners = new Set<() => void>();
let memory = "{}";

export function readVotes(): string {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory; // storage is blocked; remember for this visit
  }
}

export function setVote(url: string, vote: 1 | -1 | undefined) {
  memory = JSON.stringify({ ...parseVotes(readVotes()), [url]: vote });
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  listeners.forEach((l) => l());
}

export function parseVotes(raw: string): Votes {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
}

export function onVotes(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
