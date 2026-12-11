import type { Process } from "../types";

const TBK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf";

export const depozitoIadesi: Process = {
  slug: "depozito-iadesi",
  category: "konut",
  status: "yayinda",
  title: "Depozito iadesi: ev sahibi geri vermiyorsa",
  h1: "Depozito nasıl geri alınır? Ev sahibi iade etmezse adım adım",
  metaTitle: "Depozito iade edilmiyor: ne yapılır? İhtarname, arabulucu, icra (2026)",
  metaDescription:
    "Ev sahibi depozitoyu geri vermiyorsa: teslim tutanağı, yazılı talep, ihtarname, zorunlu arabuluculuk ve icra adımları. Hazır ihtarname metni ile.",
  keywords: ["depozito iadesi", "ev sahibi depozito vermiyor", "depozito ihtarname", "depozito ne zaman iade edilir"],
  quick: {
    answer:
      "Evi tutanakla teslim edin, depozitoyu yazılı isteyin, cevap yoksa ihtarname çekin. Ödenmezse arabulucuya, ardından icra veya dava yoluna gidin.",
    duration: "Yazılı talepten sonra birkaç hafta",
    where: "Ev sahibi → noter/e-tebligat → arabulucu",
    cost: "İhtarname için noter ücreti",
  },
  questions: [
    {
      id: "teslim",
      label: "Evi tutanakla mı teslim ettiniz?",
      options: [
        { value: "evet", label: "Evet, imzalı tutanak / fotoğraf var" },
        { value: "hayir", label: "Hayır, sadece anahtarı verdim" },
      ],
    },
    {
      id: "gerekce",
      label: "Ev sahibi ne diyor?",
      options: [
        { value: "sessiz", label: "Cevap vermiyor" },
        { value: "hasar", label: "Hasar var diyor" },
        { value: "borc", label: "Fatura/aidat borcu var diyor" },
      ],
    },
  ],
  documents: [
    { id: "sozlesme", label: "Kira sözleşmesi (depozito tutarı yazan)" },
    { id: "dekont", label: "Depozitoyu ödediğinizi gösteren dekont" },
    {
      id: "tutanak",
      label: "Teslim tutanağı ve evin teslim günü fotoğrafları/videosu",
      when: [{ q: "teslim", in: ["evet"] }],
    },
    {
      id: "foto-sonra",
      label: "Evin durumunu gösteren elinizdeki tüm fotoğraf ve mesajlar",
      detail: "Tutanak yoksa ispat için tarihli fotoğraf, mesajlar ve tanıklar önemlidir.",
      when: [{ q: "teslim", in: ["hayir"] }],
    },
    {
      id: "fatura",
      label: "Son elektrik, su, doğalgaz ve aidat ödeme dekontları",
      when: [{ q: "gerekce", in: ["borc"] }],
    },
  ],
  steps: [
    {
      title: "Yazılı olarak isteyin",
      detail: "Depozito tutarını, IBAN'ınızı ve makul bir süre (ör. 7 gün) yazarak mesaj veya e-postayla isteyin.",
      channel: "online",
    },
    {
      title: "İhtarname gönderin",
      detail: "Cevap yoksa noter veya e-tebligat yoluyla ihtarname çekin. Hazır metni rehberimizde bulabilirsiniz.",
      channel: "noter",
      link: { label: "Hazır ihtarname metni", href: "/blog/depozito-iadesi-yazili-ihtar-ornek" },
    },
    {
      title: "Hasar iddiasına cevap verin",
      detail:
        "Normal kullanımdan kaynaklanan eskime (boya solması, küçük çiviler) kiracıdan kesilemez. Ev sahibi hasarı ve tutarını ispat etmelidir.",
      when: [{ q: "gerekce", in: ["hasar"] }],
    },
    {
      title: "Arabulucuya başvurun",
      detail: "Kira uyuşmazlıklarında dava açmadan önce arabuluculuk zorunludur. Adliyedeki arabuluculuk bürosuna başvurabilirsiniz.",
      channel: "sahsen",
    },
    {
      title: "İcra takibi veya dava",
      detail: "Anlaşma olmazsa ilamsız icra takibi başlatabilir veya dava açabilirsiniz. Depozito bankada vadeli hesaptaysa banka iadesi için ayrıca bakın.",
    },
  ],
  feeRules: [],
  mistakes: [
    "Evi tutanaksız teslim etmek.",
    "Son ay kirasını 'depozitodan düşsün' diyerek ödememek: ev sahibi bunu kira borcu olarak takip edebilir.",
    "Sözlü görüşmelerle yetinip yazılı iz bırakmamak.",
  ],
  faqs: [
    {
      question: "Depozito en fazla ne kadar olabilir?",
      answer: "Konut kiralarında güvence bedeli en fazla 3 aylık kira olabilir (TBK m.342).",
    },
    {
      question: "Ev sahibi depozitodan boya parası kesebilir mi?",
      answer: "Normal kullanımdan kaynaklanan eskime için kesemez. Olağan dışı bir hasar varsa bunu ve maliyetini ispat etmesi gerekir.",
    },
  ],
  legalBasis: [
    { label: "6098 sayılı Türk Borçlar Kanunu, m.342 (güvence)" },
    { label: "TBK m.334 (olağan kullanım)" },
  ],
  whenToGetHelp: "Ev sahibi karşı alacak (hasar, kira farkı) talep ediyorsa veya tutar yüksekse arabuluculuk öncesi bir avukata danışın.",
  sources: [{ label: "Türk Borçlar Kanunu (mevzuat.gov.tr)", href: TBK }],
  lastVerified: "2026-12-11",
  related: ["kira-artisi", "tuketici-hakem-heyeti-basvurusu"],
};
