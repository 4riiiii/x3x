"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Everything under the header scrolls in here, so the header is always there without ever
 * sitting on top of a video. The browser only remembers window scrolling, so going back
 * and forward is remembered here instead.
 */
export function Page({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const places = useRef(new Map<string, number>());
  const travelling = useRef(false);
  const path = usePathname();

  useEffect(() => {
    const travel = () => (travelling.current = true);
    window.addEventListener("popstate", travel);
    return () => window.removeEventListener("popstate", travel);
  }, []);

  // Scroll keys pressed with nothing focused would otherwise go to the window, which no longer scrolls.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const el = box.current;
      if (!el || e.target !== document.body || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const screen = el.clientHeight * 0.9;
      const by: Record<string, number> = { ArrowDown: 60, ArrowUp: -60, PageDown: screen, PageUp: -screen, " ": e.shiftKey ? -screen : screen, Home: -el.scrollHeight, End: el.scrollHeight };
      if (!(e.key in by)) return;
      e.preventDefault();
      el.scrollBy({ top: by[e.key] });
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (travelling.current) box.current?.scrollTo({ top: places.current.get(path) ?? 0, behavior: "instant" });
    travelling.current = false;
  }, [path]);

  return (
    <div ref={box} onScroll={(e) => places.current.set(location.pathname, e.currentTarget.scrollTop)} className="page flex min-h-0 flex-1 flex-col overflow-x-clip overflow-y-auto">
      {children}
    </div>
  );
}
