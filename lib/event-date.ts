export const DEFAULT_EVENT_DATE = "2026-11-28";

export function parseEventDate(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day, 12));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

export function serializeEventDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function formatEventDateLabel(dateValue: string, locale = "es-AR") {
  const date = parseEventDate(dateValue) ?? parseEventDate(DEFAULT_EVENT_DATE)!;
  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC"
  }).format(date);

  return locale.startsWith("es")
    ? formattedDate.replace(",", "")
    : formattedDate;
}
