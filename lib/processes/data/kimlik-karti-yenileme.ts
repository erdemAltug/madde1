import type { Process } from "../types";

const NVI_BELGELER = "https://nvi.gov.tr/erzurum/tc-kimlik-karti-surucu-belgesi-ve-pasaport-basvurusu-icin-gerekli-belgeler";
const NVI_UCRET = "https://nvi.gov.tr/edirne/2026-yili-harc-ve-hizmet-bedelleri";

export const kimlikKartiYenileme: Process = {
  slug: "kimlik-karti-yenileme",
  category: "kimlik-seyahat",
  status: "yayinda",
  title: "Kimlik kartı yenileme ve kayıp kimlik",
  h1: "Kimlik kartı nasıl yenilenir? Kayıp kimlik, ücret ve belgeler (2026)",
  metaTitle: "Kimlik kartı yenileme ve kayıp kimlik 2026: ücret, belgeler",
  metaDescription:
    "Yeni kimlik kartı, eski nüfus cüzdanı değişimi ve kayıp kimlik için 2026 ücretleri (220 TL / 440 TL), gerekli belgeler ve randevu adımları.",
  keywords: [
    "kimlik kartı yenileme",
    "kayıp kimlik",
    "kimlik kartı ücreti 2026",
    "nüfus cüzdanı değiştirme",
    "kimlik kaybettim ne yapmalıyım",
  ],
  quick: {
    answer:
      "Ücreti yatırın, randevu alın, nüfus müdürlüğüne fotoğraflı bir kimlik belgesi ve biyometrik fotoğrafla gidin. Kayıpta yeni kimlik kartının bedeli iki katıdır.",
    duration: "Başvuru kısa sürer; kart sonradan teslim edilir",
    where: "Nüfus müdürlüğü (randevuyla)",
  },
  questions: [
    {
      id: "neden",
      label: "Neden yeni kimlik istiyorsunuz?",
      options: [
        { value: "degistirme", label: "Eski nüfus cüzdanımı değiştireceğim / bilgi değişikliği" },
        { value: "cuzdan-kayip", label: "Eski tip nüfus cüzdanımı kaybettim" },
        { value: "kart-kayip", label: "Yeni tip kimlik kartımı kaybettim" },
      ],
    },
    {
      id: "yas",
      label: "Kimlik kimin için?",
      options: [
        { value: "15ustu", label: "15 yaş ve üstü" },
        { value: "15alti", label: "15 yaş altı çocuk" },
      ],
    },
  ],
  documents: [
    {
      id: "kimlik",
      label: "Fotoğraflı ve geçerli bir kimlik belgesi",
      detail:
        "Nüfus cüzdanı, kimlik kartı, sürücü belgesi, pasaport, uluslararası aile cüzdanı veya geçici kimlik belgesi kabul edilir.",
      when: [{ q: "neden", in: ["degistirme"] }],
    },
    {
      id: "kimlik-kayip",
      label: "Varsa fotoğraflı başka bir kimlik belgesi (ehliyet, pasaport)",
      detail: "Kimliğiniz kayıpsa elinizdeki fotoğraflı belgeyle başvurabilirsiniz.",
      when: [{ q: "neden", in: ["cuzdan-kayip", "kart-kayip"] }],
    },
    {
      id: "foto",
      label: "Son 6 ayda çekilmiş 1 adet biyometrik fotoğraf",
      when: [{ q: "yas", in: ["15ustu"] }],
    },
    {
      id: "foto-cocuk",
      label: "Biyometrik fotoğraf (isteğe bağlı)",
      detail:
        "15 yaş altında fotoğraf zorunlu değildir; isterseniz ya da kimlik seyahat belgesi olarak kullanılacaksa fotoğraflı düzenlenir.",
      when: [{ q: "yas", in: ["15alti"] }],
    },
    {
      id: "ucret",
      label: "Kimlik kartı bedelinin önceden ödenmesi",
    },
  ],
  steps: [
    {
      title: "Ücreti yatırın",
      detail: "Kimlik kartı bedelini anlaşmalı bankalar, PTT, vergi dairesi veya Dijital Vergi Dairesi üzerinden ödeyin.",
      channel: "banka",
      link: { label: "Dijital Vergi Dairesi", href: "https://dijital.gib.gov.tr" },
    },
    {
      title: "Randevu alın",
      detail: "randevu.nvi.gov.tr, e-Devlet, NVİ Mobil veya Alo 199 üzerinden randevu alın. Randevu saatinden önce merkezde olun.",
      channel: "randevu",
      link: { label: "randevu.nvi.gov.tr", href: "https://randevu.nvi.gov.tr/" },
    },
    {
      title: "Nüfus müdürlüğünde başvurun",
      detail: "Belgelerinizle gidin; parmak iziniz ve imzanız alınır.",
      channel: "sahsen",
    },
    {
      title: "Kartınızı teslim alın",
      detail: "Kart basıldıktan sonra başvuru sırasında seçtiğiniz yöntemle size teslim edilir.",
    },
  ],
  feeRules: [
    { fees: ["kimlik-degistirme"], when: [{ q: "neden", in: ["degistirme", "cuzdan-kayip"] }] },
    { fees: ["kimlik-yeni-kayip"], when: [{ q: "neden", in: ["kart-kayip"] }] },
  ],
  mistakes: [
    "Ücreti ödemeden randevuya gitmek.",
    "15 yaş üstü için biyometrik olmayan (vesikalık, eski) fotoğraf götürmek.",
    "Kaybolan kimlik kartının kötüye kullanılma ihtimalini hesaba katmamak: banka ve operatörlere de haber vermek iyi olur.",
  ],
  faqs: [
    {
      question: "Kayıp kimlik kartı ücreti ne kadar? (2026)",
      answer:
        "Yeni tip kimlik kartının kaybı nedeniyle düzenlenen kart 440 TL. Eski nüfus cüzdanının kaybında veya değiştirmede 220 TL.",
    },
    {
      question: "Kimlik kartı başvurusunda ehliyet geçerli mi?",
      answer:
        "Evet. Kimlik kartı başvurusunda sürücü belgesi ve pasaport da fotoğraflı kimlik belgesi olarak kabul edilir (pasaport başvurusunda ise kabul edilmez).",
    },
    {
      question: "15 yaşından küçük çocuğa fotoğraf gerekir mi?",
      answer:
        "Zorunlu değildir. Talep edilirse veya kimlik seyahat belgesi olarak kullanılacaksa fotoğraflı düzenlenir.",
    },
  ],
  sources: [
    { label: "NVİ — Kimlik kartı başvurusunda gerekli belgeler", href: NVI_BELGELER },
    { label: "NVİ — 2026 yılı harç ve hizmet bedelleri", href: NVI_UCRET },
    { label: "NVİ randevu sistemi", href: "https://randevu.nvi.gov.tr/" },
  ],
  lastVerified: "2026-12-11",
  related: ["pasaport-alma", "ehliyet-yenileme"],
};
