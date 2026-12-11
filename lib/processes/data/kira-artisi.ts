import type { Process } from "../types";

const TBK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf";

export const kiraArtisi: Process = {
  slug: "kira-artisi",
  category: "konut",
  status: "yayinda",
  title: "Kira artışı: ev sahibi ne kadar zam yapabilir?",
  h1: "Kira artışı nasıl hesaplanır, fazlasına ne yapılır? (2026)",
  metaTitle: "Kira artışı 2026: yasal oran, fazla zam istenirse ne yapılır",
  metaDescription:
    "Konut kirasında yıllık artış önceki 12 ayın TÜFE ortalamasını geçemez. Oranı hesaplayın, fazla zam istenirse adım adım ne yapacağınızı öğrenin.",
  keywords: ["kira artışı", "kira artış oranı 2026", "ev sahibi fazla zam istedi", "kira tespit davası"],
  quick: {
    answer:
      "Yeni kira yılında artış, önceki 12 aylık TÜFE ortalamasını geçemez. Fazlasını ödemek zorunda değilsiniz; yasal oranla ödemeye devam edin ve yazılı bildirin.",
    duration: "Her kira yılı başında",
    where: "Ev sahibiyle yazılı; anlaşmazlıkta arabulucu",
    cost: "Hesaplama ücretsiz",
  },
  tool: { label: "Kira artışımı hesapla", href: "/araclar/kira-sozlesmesi-artis-orani-hesaplama" },
  questions: [
    {
      id: "sure",
      label: "Kaç yıldır bu evde kiracısınız?",
      options: [
        { value: "5alti", label: "5 yıldan az" },
        { value: "5ustu", label: "5 yıl ve üzeri" },
      ],
    },
    {
      id: "durum",
      label: "Ev sahibi ne istiyor?",
      options: [
        { value: "yasal", label: "Yasal oran kadar" },
        { value: "fazla", label: "Yasal oranın üstünde" },
        { value: "tahliye", label: "Zam yapmazsam çık diyor" },
      ],
    },
  ],
  documents: [
    { id: "sozlesme", label: "Kira sözleşmesi", detail: "Başlangıç tarihi ve artış maddesine bakın." },
    { id: "dekont", label: "Kira ödeme dekontları", detail: "Kirayı banka üzerinden, açıklamalı ödeyin." },
    {
      id: "yazisma",
      label: "Ev sahibinin zam talebi (mesaj, e-posta, ihtarname)",
      when: [{ q: "durum", in: ["fazla", "tahliye"] }],
    },
  ],
  steps: [
    {
      title: "Yasal artışı hesaplayın",
      detail:
        "Kira yılının başladığı aydan önceki 12 aylık TÜFE ortalaması üst sınırdır. Sözleşmede daha düşük oran yazıyorsa o geçerlidir.",
      channel: "online",
      link: { label: "Hesaplayıcı", href: "/araclar/kira-sozlesmesi-artis-orani-hesaplama" },
    },
    {
      title: "Yasal oranla ödemeye devam edin",
      detail:
        "Fazla talebi kabul etmek zorunda değilsiniz. Yeni kirayı yasal oranla artırıp banka üzerinden 'X ayı kirası' açıklamasıyla ödeyin.",
      channel: "banka",
      when: [{ q: "durum", in: ["fazla", "tahliye"] }],
    },
    {
      title: "Yazılı bildirin",
      detail: "Ev sahibine hangi oranı neden uyguladığınızı kısa ve kibar bir mesajla, kanun maddesini belirterek yazın.",
      when: [{ q: "durum", in: ["fazla", "tahliye"] }],
    },
    {
      title: "Tahliye tehdidine karşı",
      detail:
        "Konut kirasında 'zam yapmazsan çık' bir tahliye sebebi değildir. Ev sahibi ancak kanundaki sebeplerle (ihtiyaç, iki haklı ihtar, süre sonu bildirimi vb.) dava açabilir.",
      when: [{ q: "durum", in: ["tahliye"] }],
    },
    {
      title: "5 yılı doldurduysanız: kira tespiti",
      detail:
        "5 yıldan uzun kiracılıkta yeni kira, emsal kiralara göre hâkim tarafından belirlenebilir (kira tespit davası). Dava öncesi arabuluculuk zorunludur.",
      when: [{ q: "sure", in: ["5ustu"] }],
    },
  ],
  feeRules: [],
  mistakes: [
    "Elden veya açıklamasız ödeme yapmak: ödemeyi ispat etmek zorlaşır.",
    "Fazla zammı sözlü kabul edip sonra itiraz etmek.",
    "Kirayı hiç ödememek: temerrüt tahliye sebebidir. İtiraz etseniz bile yasal oranı ödeyin.",
  ],
  faqs: [
    {
      question: "Ev sahibi her yıl istediği kadar zam yapabilir mi?",
      answer: "Hayır. Konut kirasında yıllık artış önceki 12 aylık TÜFE ortalamasını geçemez (TBK m.344).",
    },
    {
      question: "5 yıl dolunca ne değişir?",
      answer: "5 yılı aşan kiralarda yeni kira bedeli, emsal kiralar dikkate alınarak hâkimce belirlenebilir.",
    },
  ],
  legalBasis: [
    { label: "6098 sayılı Türk Borçlar Kanunu, m.344 (kira bedelinin belirlenmesi)" },
    { label: "TBK m.347–352 (tahliye sebepleri)" },
  ],
  whenToGetHelp: "Ev sahibi tahliye davası veya icra takibi başlattıysa süreleri kaçırmamak için hemen bir avukata danışın.",
  sources: [
    { label: "Türk Borçlar Kanunu (mevzuat.gov.tr)", href: TBK },
    { label: "TÜİK — Tüketici fiyat endeksi", href: "https://data.tuik.gov.tr/" },
  ],
  lastVerified: "2026-12-11",
  related: ["depozito-iadesi", "tuketici-hakem-heyeti-basvurusu"],
};
