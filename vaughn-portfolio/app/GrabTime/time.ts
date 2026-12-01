import "server-only";

async function fetchTime(): Promise<number | null> {
  const token = process.env.TIMEZONE_API_TOKEN?.trim();
  if (!token) return null;

  try {
    const response = await fetch(
      "https://api.timezone.io/v1/timezones/America/Los_Angeles",
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return null;
    const payload: { data?: { current?: { utc_datetime?: unknown; datetime?: unknown } } } | null =
      await response.json();
    const current = payload?.data?.current;
    const datetime = current?.utc_datetime ?? current?.datetime;
    if (typeof datetime !== "string" || !/(?:Z|[+-]\d{2}:\d{2})$/.test(datetime)) return null;

    const timestamp = Date.parse(datetime);
    return Number.isFinite(timestamp) ? timestamp : null;
  } catch {
    return null;
  }
}

export async function getCurrentTime(): Promise<number> {
  return (await fetchTime()) ?? Date.now();
}
