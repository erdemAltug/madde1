import type { Process } from "../types";

const TICARET = "https://ticaret.gov.tr/tuketici/tuketici-hakem-heyetleri/tuketici-hakem-heyetlerine-iliskin-bilgilendirme-metni";
const RG = "https://www.resmigazete.gov.tr/eskiler/2025/12/20251223.htm";

export const tuketiciHakemHeyeti: Process = {
  slug: "tuketici-hakem-heyeti-basvurusu",
  category: "tuketici",
  status: "yayinda",
  title: "Tüketici hakem heyetine başvuru",
  h1: "Tüketici hakem heyetine nasıl başvurulur? Sınır, belgeler ve e-Devlet (2026)",
  metaTitle: "Tüketici hakem heyeti başvurusu 2026: 186.000 TL sınırı, e-Devlet adımları",
  metaDescription:
    "Ayıplı ürün, iade edilmeyen para veya hizmet sorunu için tüketici hakem heyetine ücretsiz başvuru: 2026 sınırı 186.000 TL, gerekli belgeler, e-Devlet adımları ve itiraz.",
  keywords: ["tüketici hakem heyeti başvurusu", "tüketici hakem heyeti sınırı 2026", "e-devlet tüketici şikayeti", "ayıplı ürün iade"],
  quick: {
    answer:
      "Uyuşmazlık tutarı 186.000 TL'nin altındaysa e-Devlet'teki Tüketici Bilgi Sistemi (TÜBİS) üzerinden ücretsiz başvurun; fatura, sözleşme ve yazışmaları ekleyin.",
    duration: "Karar genelde birkaç ay içinde",
    where: "e-Devlet (TÜBİS) veya kaymakamlık",
    cost: "Başvuru ücretsiz",
  },
  questions: [
    {
      id: "tutar",
      label: "Uyuşmazlık tutarı ne kadar?",
      options: [
        { value: "alt", label: "186.000 TL'nin altında" },
        { value: "ust", label: "186.000 TL ve üzeri" },
      ],
    },
    {
      id: "konu",
      label: "Sorun ne?",
      options: [
        { value: "ayipli", label: "Ayıplı / bozuk ürün" },
        { value: "iade", label: "İade ettim, param ödenmedi" },
        { value: "hizmet", label: "Hizmet / abonelik sorunu" },
      ],
    },
  ],
  documents: [
    { id: "fatura", label: "Fatura, fiş veya sipariş belgesi" },
    { id: "kimlik", label: "e-Devlet şifresi (online başvuru için)" },
    { id: "yazisma", label: "Satıcıyla yazışmalar, şikâyet kayıtları, ekran görüntüleri" },
    {
      id: "servis",
      label: "Servis/tamir fişleri veya ürünün ayıbını gösteren fotoğraf",
      when: [{ q: "konu", in: ["ayipli"] }],
    },
    {
      id: "iade-kanit",
      label: "İade kargo takip numarası ve teslim kaydı",
      when: [{ q: "konu", in: ["iade"] }],
    },
    {
      id: "sozlesme",
      label: "Abonelik/hizmet sözleşmesi",
      when: [{ q: "konu", in: ["hizmet"] }],
    },
  ],
  steps: [
    {
      title: "Önce satıcıya yazılı bildirin",
      detail: "Talebinizi (iade, değişim, onarım, bedel indirimi) yazılı ve tarihli olarak iletin. Cevap gelmezse bu kayıt başvurunuzu güçlendirir.",
      channel: "online",
    },
    {
      title: "e-Devlet'ten başvurun",
      detail:
        "turkiye.gov.tr'de 'Tüketici Şikâyeti Başvurusu (TÜBİS)' hizmetine girin, satıcının bilgilerini ve talebinizi yazın, belgeleri yükleyin.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
      when: [{ q: "tutar", in: ["alt"] }],
    },
    {
      title: "Tüketici mahkemesine gidin (önce arabulucu)",
      detail:
        "186.000 TL ve üzerindeki uyuşmazlıklarda hakem heyeti görevli değildir. Önce zorunlu arabulucuya, anlaşma olmazsa tüketici mahkemesine başvurulur.",
      when: [{ q: "tutar", in: ["ust"] }],
    },
    {
      title: "Kararı bekleyin ve uygulatın",
      detail:
        "Heyet dosyayı inceler, gerekirse bilirkişi atar. Karar size ve satıcıya tebliğ edilir; satıcı ödemezse kararı icra yoluyla takip edebilirsiniz.",
    },
    {
      title: "İtiraz",
      detail: "Karara tebliğden itibaren 2 hafta içinde tüketici mahkemesine itiraz edilebilir. İtiraz kararın icrasını kendiliğinden durdurmaz.",
    },
  ],
  feeRules: [],
  mistakes: [
    "Tutarı yanlış hesaplamak: sınırın üstündeki başvurular görev yönünden reddedilir.",
    "Fatura ve yazışmaları eklememek.",
    "Satıcının doğru unvan ve adresini yazmamak: tebligat yapılamaz.",
  ],
  faqs: [
    {
      question: "2026'da tüketici hakem heyeti sınırı ne kadar?",
      answer: "186.000 TL. Bu tutarın altındaki uyuşmazlıklarda hakem heyetine başvurmak zorunludur.",
    },
    {
      question: "Başvuru ücretli mi?",
      answer: "Hayır, tüketici hakem heyetine başvuru ücretsizdir.",
    },
  ],
  legalBasis: [
    { label: "6502 sayılı Tüketicinin Korunması Hakkında Kanun, m.68–70" },
    { label: "Tüketici Hakem Heyetleri Yönetmeliği" },
  ],
  whenToGetHelp: "Tutar sınırın üstündeyse veya karşı taraf büyük bir şirketse, tüketici mahkemesi sürecinde bir avukattan destek almak faydalı olur.",
  sources: [
    { label: "Ticaret Bakanlığı — Tüketici hakem heyetleri bilgilendirme", href: TICARET },
    { label: "Resmî Gazete 23.12.2025 (33116) — 2026 parasal sınırlar", href: RG },
  ],
  lastVerified: "2026-12-11",
  related: ["kira-artisi", "depozito-iadesi"],
};
