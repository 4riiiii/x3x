const DUBLIN = "Europe/Dublin";

function dublinParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: DUBLIN,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute"), second: get("second") };
}

/** How far Dublin's clock is ahead of UTC at this instant, in ms. */
function dublinOffset(date: Date) {
  const p = dublinParts(date);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

/** The next Friday 19:00 Dublin time strictly after `now`. */
export function nextDrop(now: Date): Date {
  const p = dublinParts(now);
  const today = new Date(Date.UTC(p.year, p.month - 1, p.day));
  let daysAhead = (5 - today.getUTCDay() + 7) % 7;
  for (;;) {
    // Clock changes happen early on Sundays, so one offset correction is enough for a Friday evening.
    const wall = Date.UTC(p.year, p.month - 1, p.day + daysAhead, 19);
    const instant = new Date(wall - dublinOffset(new Date(wall)));
    if (instant > now) return instant;
    daysAhead += 7;
  }
}
