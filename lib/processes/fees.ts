/**
 * Tüm süreçlerin ücretleri tek yerde. Yılbaşında (harç/değerli kâğıt güncellemesi) yalnız burası değişir.
 * Her kalem resmi bir kaynaktan alınmalı; kaynak ve yıl zorunlu.
 */
export type Fee = {
  label: string;
  amount: number;
  year: number;
  source: string;
  /** Her yıl 1 Ocak'ta yeniden değerleme ile değişir */
  revalues?: boolean;
};

const NVI_2026 = "https://nvi.gov.tr/edirne/2026-yili-harc-ve-hizmet-bedelleri";

export const FEES: Record<string, Fee> = {
  // Pasaport — Umuma mahsus (bordo)
  "pasaport-defter": { label: "Pasaport defter bedeli", amount: 1351, year: 2026, source: NVI_2026, revalues: true },
  "pasaport-harc-6ay": { label: "Pasaport harcı (6 ay)", amount: 2806.5, year: 2026, source: NVI_2026, revalues: true },
  "pasaport-harc-1yil": { label: "Pasaport harcı (1 yıl)", amount: 4103, year: 2026, source: NVI_2026, revalues: true },
  "pasaport-harc-2yil": { label: "Pasaport harcı (2 yıl)", amount: 6698.5, year: 2026, source: NVI_2026, revalues: true },
  "pasaport-harc-3yil": { label: "Pasaport harcı (3 yıl)", amount: 9516, year: 2026, source: NVI_2026, revalues: true },
  "pasaport-harc-10yil": { label: "Pasaport harcı (10 yıl)", amount: 13410.4, year: 2026, source: NVI_2026, revalues: true },

  // T.C. kimlik kartı
  "kimlik-degistirme": { label: "Kimlik kartı bedeli (değiştirme / eski cüzdan kaybı)", amount: 220, year: 2026, source: NVI_2026, revalues: true },
  "kimlik-yeni-kayip": { label: "Kimlik kartı bedeli (yeni kimlik kartı kaybı)", amount: 440, year: 2026, source: NVI_2026, revalues: true },

  // Sürücü belgesi
  "ehliyet-degerli-kagit": { label: "Sürücü belgesi değerli kâğıt bedeli", amount: 1690, year: 2026, source: NVI_2026, revalues: true },
  "ehliyet-vakif": { label: "Vakıf hizmet bedeli", amount: 425, year: 2026, source: NVI_2026, revalues: true },
  "ehliyet-harc-a": { label: "Sürücü belgesi harcı (A, A1, A2, F, H)", amount: 2239.9, year: 2026, source: NVI_2026, revalues: true },
  "ehliyet-harc-b": { label: "Sürücü belgesi harcı (B)", amount: 6754.6, year: 2026, source: NVI_2026, revalues: true },
  "ehliyet-harc-c-d": { label: "Sürücü belgesi harcı (B1, BE, C, C1, CE, D, D1, G, M…)", amount: 11271.2, year: 2026, source: NVI_2026, revalues: true },
};

/** 2027 için açıklanan yeniden değerleme oranı (haber kaynaklarına göre; Resmi Gazete tebliği bekleniyor) */
export const NEXT_YEAR_NOTE =
  "Harç ve değerli kâğıt bedelleri her yıl 1 Ocak'ta güncellenir. 2027 tutarları yayımlandığında bu sayfayı güncelliyoruz.";

export function feeTotal(ids: string[]): number {
  return ids.reduce((t, id) => t + (FEES[id]?.amount ?? 0), 0);
}

export function formatTL(n: number): string {
  return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n) + " TL";
}
