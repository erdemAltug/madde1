/**
 * Süreç motoru: her resmi/hukuki süreç tek bir veri dosyasıdır, aynı şablonla sayfaya dönüşür.
 * Veri saf JSON olmalı (fonksiyon yok) — sunucudan istemci sihirbazına olduğu gibi aktarılır.
 */

export type ProcessCategory =
  | "kimlik-seyahat"
  | "konut"
  | "is"
  | "gayrimenkul"
  | "arac"
  | "aile-miras"
  | "borc-icra"
  | "tuketici"
  | "sgk"
  | "is-kurma"
  | "askerlik"
  | "uyusmazlik";

/** Sihirbaz cevabına bağlı gösterim: tüm koşullar sağlanırsa öğe görünür */
export type Condition = { q: string; in: string[] };

export type Question = {
  id: string;
  label: string;
  options: { value: string; label: string }[];
};

export type Channel = "e-devlet" | "randevu" | "sahsen" | "banka" | "noter" | "online" | "kargo" | "telefon";

export type DocumentItem = {
  id: string;
  label: string;
  detail?: string;
  /** e-Devlet'ten alınabiliyorsa */
  eDevlet?: boolean;
  when?: Condition[];
};

export type Step = {
  title: string;
  detail: string;
  channel?: Channel;
  /** "~20 dakika", "1–2 hafta" gibi */
  duration?: string;
  link?: { label: string; href: string };
  when?: Condition[];
};

/** Bir sihirbaz cevabına göre seçilen ücret kalemleri */
export type FeeRule = { fees: string[]; when?: Condition[] };

export type Source = { label: string; href: string };

export type ProcessStatus = "taslak" | "yayinda";

export type Process = {
  slug: string;
  category: ProcessCategory;
  status: ProcessStatus;
  /** Kart ve liste başlığı */
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** İlk ekrandaki hızlı cevap */
  quick: {
    answer: string;
    duration: string;
    where: string;
    /** Ücret sabit tutar değilse (oran, değişken) burada yazılır; feeRules boş kalabilir */
    cost?: string;
  };
  /** Süreçle ilgili hesaplayıcı */
  tool?: { label: string; href: string };
  questions: Question[];
  documents: DocumentItem[];
  steps: Step[];
  feeRules: FeeRule[];
  mistakes: string[];
  faqs: { question: string; answer: string }[];
  legalBasis?: { label: string; note?: string }[];
  /** Avukat/uzman gerektiğinde açıkça söylenecek durum */
  whenToGetHelp?: string;
  sources: Source[];
  /** YYYY-MM-DD — kalite kapısında doğrulandığı gün */
  lastVerified: string;
  related: string[];
};

export function matches(when: Condition[] | undefined, answers: Record<string, string>): boolean {
  if (!when?.length) return true;
  return when.every((c) => {
    const a = answers[c.q];
    return a === undefined || c.in.includes(a);
  });
}

/** Ücret kuralları için: cevaplanmamış soru koşulu sağlamaz */
export function matchesStrict(when: Condition[] | undefined, answers: Record<string, string>): boolean {
  if (!when?.length) return true;
  return when.every((c) => answers[c.q] !== undefined && c.in.includes(answers[c.q]));
}

/** Seçilen cevaplara göre ücret kalemleri */
export function selectFees(p: Pick<Process, "feeRules">, answers: Record<string, string>): string[] {
  return p.feeRules.filter((r) => matchesStrict(r.when, answers)).flatMap((r) => r.fees);
}

/** Tüm cevap kombinasyonları üzerinden en düşük/en yüksek toplam (hızlı cevaptaki aralık için) */
export function feeRange(p: Pick<Process, "feeRules" | "questions">, total: (ids: string[]) => number): [number, number] {
  let combos: Record<string, string>[] = [{}];
  for (const q of p.questions) {
    combos = combos.flatMap((c) => q.options.map((o) => ({ ...c, [q.id]: o.value })));
  }
  const totals = combos.map((a) => total(selectFees(p, a)));
  return [Math.min(...totals), Math.max(...totals)];
}
