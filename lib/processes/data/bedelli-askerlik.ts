import type { Process } from "../types";

export const bedelliAskerlik: Process = {
  slug: "bedelli-askerlik",
  category: "askerlik",
  status: "yayinda",
  title: "Bedelli askerlik başvurusu",
  h1: "Bedelli askerlik nasıl yapılır? Ücret, başvuru ve ödeme (2026)",
  metaTitle: "Bedelli askerlik 2026: ücret, e-Devlet başvurusu, ödeme ve celp",
  metaDescription:
    "Bedelli askerlik ücreti Temmuz–Aralık 2026 için 472.653,60 TL. e-Devlet'ten başvuru, ödeme, temel askerlik eğitimi ve Ocak 2027 güncellemesi.",
  keywords: ["bedelli askerlik", "bedelli askerlik ücreti 2026", "bedelli askerlik başvurusu e-devlet", "bedelli askerlik ne zaman"],
  quick: {
    answer:
      "e-Devlet'ten bedelli askerlik başvurusu yapın, bedeli tek seferde yatırın; temel askerlik eğitimi için sevk tarihinizi e-Devlet'ten takip edin.",
    duration: "Başvuru online; eğitim kısa süreli",
    where: "e-Devlet (MSB Askeralma)",
    cost: "472.653,60 TL (Temmuz–Aralık 2026)",
  },
  questions: [
    {
      id: "durum",
      label: "Askerlik durumunuz?",
      options: [
        { value: "yoklama", label: "Yoklamam yapıldı, sevk bekliyorum" },
        { value: "yurtdisi", label: "Yurt dışında yaşıyorum" },
      ],
    },
  ],
  documents: [
    { id: "edevlet", label: "e-Devlet şifresi" },
    { id: "odeme", label: "Bedelin ödendiğini gösteren dekont" },
    {
      id: "doviz",
      label: "Dövizle askerlik için yurt dışı ikamet ve çalışma şartlarını gösteren belgeler",
      detail: "Yurt dışında yaşayanlar için ayrı bir 'dövizle askerlik' sistemi vardır; şartlarını MSB'den kontrol edin.",
      when: [{ q: "durum", in: ["yurtdisi"] }],
    },
  ],
  steps: [
    {
      title: "Güncel bedeli kontrol edin",
      detail: "Bedel her yıl Ocak ve Temmuz'da memur maaş katsayısına göre güncellenir. Başvurudan önce e-Devlet'te gösterilen tutarı esas alın.",
      channel: "e-devlet",
    },
    {
      title: "e-Devlet'ten başvurun",
      detail: "turkiye.gov.tr'de 'Bedelli Askerlik Başvurusu' hizmetinden başvurunuzu yapın.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
    },
    {
      title: "Bedeli ödeyin",
      detail: "Ödemeyi başvuruda belirtilen bankalardan tek seferde yapın. Güncelleme tarihinden önce ödenmeyen başvurular yeni tutara tabi olabilir.",
      channel: "banka",
    },
    {
      title: "Temel askerlik eğitimine katılın",
      detail: "Sevk dönemi ve birliğiniz e-Devlet'te ilan edilir. Belirtilen tarihte birliğe katılın.",
      channel: "sahsen",
    },
  ],
  feeRules: [],
  mistakes: [
    "Ocak güncellemesinden önce ödemeyi tamamlamamak: tutar artabilir.",
    "Sevk tarihini takip etmemek: geç katılım yoklama kaçağı sayılabilir.",
  ],
  faqs: [
    {
      question: "Bedelli askerlik ücreti 2026'da ne kadar?",
      answer: "Temmuz–Aralık 2026 dönemi için 472.653,60 TL olarak açıklandı. Ocak 2027'de yeniden güncellenecek.",
    },
  ],
  legalBasis: [{ label: "7179 sayılı Askeralma Kanunu, m.10 (bedelli askerlik)" }],
  sources: [
    { label: "MSB Askeralma Genel Müdürlüğü", href: "https://www.msb.gov.tr/" },
    { label: "Gazete Oksijen — MSB bedelli askerlik ücretini açıkladı (Temmuz 2026)", href: "https://gazeteoksijen.com/turkiye/msb-bedelli-askerlik-fiyatini-acikladi-281799" },
  ],
  lastVerified: "2026-12-11",
  related: ["pasaport-alma"],
};
