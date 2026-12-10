// 25 December 2026, 18:00 in Türkiye (UTC+03:00).
export const GIFT_OPENS_AT = Date.parse("2026-12-25T18:00:00+03:00");
// The owner will provide the envelope's message later. Deliberately empty.
export const HOLIDAY_LETTER = "";
export function giftCountdown(now: number) {
  const total = Math.max(0, Math.ceil((GIFT_OPENS_AT - now) / 1000));
  return { ready: now >= GIFT_OPENS_AT, values: [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60] };
}
