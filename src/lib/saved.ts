"use client";

/** Small things kept in this browser only, until the database and accounts arrive. */
export function savedMap<T>(key: string) {
  const listeners = new Set<() => void>();
  let memory = "{}";

  const read = () => {
    try {
      return localStorage.getItem(key) ?? memory;
    } catch {
      return memory; // storage is blocked; remember for this visit
    }
  };
  const parse = (raw: string): Record<string, T | undefined> => {
    try {
      return JSON.parse(raw) ?? {};
    } catch {
      return {};
    }
  };

  return {
    read,
    parse,
    set(id: string, value: T | undefined) {
      memory = JSON.stringify({ ...parse(read()), [id]: value });
      try {
        localStorage.setItem(key, memory);
      } catch {}
      listeners.forEach((l) => l());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      window.addEventListener("storage", listener);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
      };
    },
  };
}

/** 1 is liked, -1 is not for me. */
export const votes = savedMap<1 | -1>("x3x-votes");
export const reviews = savedMap<string>("x3x-reviews");
