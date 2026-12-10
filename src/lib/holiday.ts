// 25 December 2026, 18:00 in Türkiye (UTC+03:00).
export const GIFT_OPENS_AT = Date.parse("2026-12-25T18:00:00+03:00");
// Anniversary letter supplied by the owner.
export const HOLIDAY_LETTER = "Yavrum Onuncu ayımıza girerken sana uzun uzun süslü cümleler kurmak yerine içimden geçenleri en doğal haliyle söylemek istiyorum; o içimi açan gülüşün, yanında gardımı indirip nefes alabildiğim huzurun, ufak detayları kaçırmayan düşünceli halin, yorgunken bile beni toparlayan sesin, en saçma anları bile kahkahaya çevirebilen neşen, içinde ne olursa olsun dışarıya gösterdiğin güçlü duruşun, sana has o asla taklit edilemez mimiklerin, kelimelere dökemediğimde bile anlaşıldığımı hissettirebilmen, hayatımın merkezinde bu kadar doğal durman ve hiçbir şeyi zorlamadan sadece \"sen\" olman, bunların hepsi yavrum seni sen yapan şeyler. ve ben Seni sen olduğun için çok seviyorum güzelim benim, onuncu ayımız kutlu olsun, iyi ki varsın, iyi ki hayatımdasın.";
export function giftCountdown(now: number) {
  const total = Math.max(0, Math.ceil((GIFT_OPENS_AT - now) / 1000));
  return { ready: now >= GIFT_OPENS_AT, values: [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60] };
}
