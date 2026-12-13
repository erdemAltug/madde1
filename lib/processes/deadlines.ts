/**
 * Süreçlere bağlı yasal süreler. Kullanıcı başlangıç tarihini girer, son gün hesaplanır ve
 * mevcut hatırlatma takvimine (legal_events) eklenir; günlük cron 30/7/1/0 gün kala e-posta atar.
 * Tanımı olmayan süreçlerde kullanıcı kendi randevu / son tarihini ekleyebilir.
 */
export type ProcessDeadline = {
  id: string;
  /** Takvimde görünen başlık */
  title: string;
  /** Kullanıcıya sorulan başlangıç tarihi */
  anchorLabel: string;
  days?: number;
  months?: number;
  /** Hatırlatma e-postasına eklenen kısa not */
  note: string;
};

export const PROCESS_DEADLINES: Record<string, ProcessDeadline[]> = {
  "issizlik-maasi-basvurusu": [
    {
      id: "basvuru",
      title: "İşsizlik maaşı başvurusu son gün",
      anchorLabel: "İş akdinizin sona erdiği tarih",
      days: 30,
      note: "İŞKUR'a 30 gün içinde başvurun; geç kalınan günler ödeme süresinden düşer.",
    },
  ],
  "isten-cikarilinca-ne-yapilir": [
    {
      id: "ise-iade",
      title: "İşe iade için arabulucuya başvuru son gün",
      anchorLabel: "Fesih bildiriminin size ulaştığı tarih",
      months: 1,
      note: "İşe iade için fesih bildiriminden itibaren 1 ay içinde arabulucuya başvurulmalı.",
    },
    {
      id: "issizlik",
      title: "İşsizlik maaşı başvurusu son gün",
      anchorLabel: "İş akdinizin sona erdiği tarih",
      days: 30,
      note: "İŞKUR'a 30 gün içinde başvurun.",
    },
  ],
  "icra-takibine-itiraz": [
    {
      id: "itiraz",
      title: "Ödeme emrine itiraz son gün",
      anchorLabel: "Ödeme emrinin tebliğ tarihi",
      days: 7,
      note: "Genel haciz yolunda itiraz süresi 7 gün; senet ve çekte 5 gün ve icra mahkemesine yapılır.",
    },
  ],
  "veraset-ilami-ve-miras": [
    {
      id: "ret",
      title: "Mirası reddetme son gün",
      anchorLabel: "Ölüm tarihi (veya ölümü öğrendiğiniz tarih)",
      months: 3,
      note: "Mirası reddetme süresi 3 ay. Bu sürede terekeden para çekmek kabul sayılabilir.",
    },
    {
      id: "beyanname",
      title: "Veraset ve intikal vergisi beyannamesi son gün",
      anchorLabel: "Ölüm tarihi",
      months: 4,
      note: "Türkiye'deki ölümlerde beyanname 4 ay içinde verilir.",
    },
  ],
  "trafik-cezasina-itiraz": [
    {
      id: "itiraz",
      title: "Trafik cezasına itiraz son gün",
      anchorLabel: "Cezanın tebliğ tarihi",
      days: 15,
      note: "Sulh ceza hâkimliğine 15 gün içinde itiraz edilir.",
    },
  ],
  "tuketici-hakem-heyeti-basvurusu": [
    {
      id: "karar-itiraz",
      title: "Hakem heyeti kararına itiraz son gün",
      anchorLabel: "Kararın tebliğ tarihi",
      days: 14,
      note: "Hakem heyeti kararına 2 hafta içinde tüketici mahkemesinde itiraz edilebilir.",
    },
  ],
};

export function addToIso(iso: string, d: ProcessDeadline): string {
  const [y, m, day] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + (d.months ?? 0), day + (d.days ?? 0)));
  return dt.toISOString().slice(0, 10);
}
