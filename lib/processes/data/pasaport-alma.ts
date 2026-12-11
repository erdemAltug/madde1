import type { Process } from "../types";

const NVI_PASAPORT = "https://nvi.gov.tr/konya/pasaport";
const NVI_BELGELER = "https://nvi.gov.tr/erzurum/tc-kimlik-karti-surucu-belgesi-ve-pasaport-basvurusu-icin-gerekli-belgeler";
const NVI_UCRET = "https://nvi.gov.tr/edirne/2026-yili-harc-ve-hizmet-bedelleri";

const SURE = [
  { v: "6ay", fee: "pasaport-harc-6ay" },
  { v: "1yil", fee: "pasaport-harc-1yil" },
  { v: "2yil", fee: "pasaport-harc-2yil" },
  { v: "3yil", fee: "pasaport-harc-3yil" },
  { v: "10yil", fee: "pasaport-harc-10yil" },
];

export const pasaportAlma: Process = {
  slug: "pasaport-alma",
  category: "kimlik-seyahat",
  status: "yayinda",
  title: "Pasaport alma ve yenileme",
  h1: "Pasaport nasıl alınır? Ücret, belgeler ve adım adım başvuru (2026)",
  metaTitle: "Pasaport nasıl alınır 2026: ücret, gerekli belgeler, randevu",
  metaDescription:
    "Bordo pasaport için 2026 harç ve defter bedeli (6 ay–10 yıl), gerekli belgeler, 18 yaş altı ve öğrenci durumu, randevu ve teslim. Size özel belge listesi.",
  keywords: [
    "pasaport nasıl alınır",
    "pasaport ücreti 2026",
    "pasaport harcı",
    "pasaport için gerekli belgeler",
    "pasaport yenileme",
    "çocuk pasaportu",
  ],
  quick: {
    answer:
      "Harç ve defter bedelini yatırın, randevu alın, nüfus müdürlüğünde biyometrik fotoğraf ve kimliğinizle başvurun. Pasaport Ankara'da basılıp PTT kargoyla adresinize gelir.",
    duration: "Başvuru ortalama 20 dakika",
    where: "İlçe nüfus müdürlüğü (randevuyla)",
  },
  questions: [
    {
      id: "kisi",
      label: "Pasaport kimin için?",
      options: [
        { value: "yetiskin", label: "Kendim (18 yaş üstü)" },
        { value: "cocuk", label: "18 yaş altı çocuğum" },
      ],
    },
    {
      id: "ogrenci",
      label: "25 yaşından küçük öğrenci misiniz?",
      options: [
        { value: "hayir", label: "Hayır" },
        { value: "evet", label: "Evet" },
      ],
    },
    {
      id: "sure",
      label: "Kaç yıllık pasaport?",
      options: [
        { value: "6ay", label: "6 ay" },
        { value: "1yil", label: "1 yıl" },
        { value: "2yil", label: "2 yıl" },
        { value: "3yil", label: "3 yıl" },
        { value: "10yil", label: "10 yıl" },
      ],
    },
  ],
  documents: [
    {
      id: "kimlik",
      label: "T.C. kimlik kartı, nüfus cüzdanı veya geçici kimlik belgesi",
      detail: "Sürücü belgesi, kurum kimliği, aile cüzdanı veya eski pasaport kimlik yerine kabul edilmez.",
    },
    {
      id: "foto",
      label: "Son 6 ayda çekilmiş 1 adet biyometrik fotoğraf",
      detail: "Başvurudan sonra size geri verilir.",
    },
    {
      id: "dekont",
      label: "Harç ve defter bedelinin başvurudan önce ödenmiş olması",
      detail: "Ödeme sistemde görüldüğü için dekont istenmez. Öğrenciyseniz yalnızca defter bedeli ödenir.",
    },
    {
      id: "eski",
      label: "Varsa elinizdeki geçerli (iptal edilmemiş) pasaport",
    },
    {
      id: "veli",
      label: "Anne ve babanın kimlikleri ile birlikte başvuruda bulunması",
      detail:
        "İkisi de gelemiyorsa gelemeyen ebeveynden noter onaylı muvafakatname gerekir. Vasi/kayyum varsa mahkeme kararı.",
      when: [{ q: "kisi", in: ["cocuk"] }],
    },
    {
      id: "cocuk-kendisi",
      label: "Çocuğun kendisi (başvuruda hazır bulunmalı)",
      when: [{ q: "kisi", in: ["cocuk"] }],
    },
    {
      id: "ogrenci-belgesi",
      label: "Öğrenci belgesi",
      detail: "e-Devlet'te öğrenci olarak görünüyorsanız istenmeyebilir.",
      eDevlet: true,
      when: [{ q: "ogrenci", in: ["evet"] }],
    },
  ],
  steps: [
    {
      title: "Ücreti yatırın",
      detail:
        "Harç ve defter bedelini anlaşmalı bankalardan, PTT'den, vergi dairesinden ya da internetten Dijital Vergi Dairesi üzerinden ödeyin.",
      channel: "banka",
      duration: "5 dakika",
      link: { label: "Dijital Vergi Dairesi", href: "https://dijital.gib.gov.tr" },
    },
    {
      title: "Randevu alın",
      detail: "randevu.nvi.gov.tr, NVİ Mobil uygulaması veya 199 numaralı hattan uygun bir nüfus müdürlüğüne randevu alın.",
      channel: "randevu",
      duration: "5 dakika",
      link: { label: "randevu.nvi.gov.tr", href: "https://randevu.nvi.gov.tr/" },
    },
    {
      title: "Nüfus müdürlüğünde başvurun",
      detail:
        "Randevu saatinde gidin, sıramatikten numara alın. Parmak izi ve imzanız alınır, fotoğrafınız kontrol edilir.",
      channel: "sahsen",
      duration: "~20 dakika",
    },
    {
      title: "Pasaportunuzu teslim alın",
      detail:
        "Pasaport Ankara'da basılır ve PTT kargoyla bildirdiğiniz adrese gönderilir. Acil yolculuğunuz varsa başvuruda uçak bileti gibi bir belge göstererek öncelikli basım isteyebilirsiniz.",
      channel: "kargo",
    },
  ],
  feeRules: [
    { fees: ["pasaport-defter"] },
    ...SURE.map((s) => ({ fees: [s.fee], when: [{ q: "sure", in: [s.v] }, { q: "ogrenci", in: ["hayir"] }] })),
  ],
  mistakes: [
    "Kimlik yerine ehliyetle gitmek: sürücü belgesi kabul edilmez, başvuru yapılamaz.",
    "Ücreti yatırmadan randevuya gitmek: ödeme sistemde görünmeden başvuru alınmaz.",
    "Çocuk başvurusunda tek ebeveynin gelmesi: diğer ebeveynin noter onaylı muvafakatnamesi yoksa başvuru tamamlanmaz.",
    "Yeni pasaport alırken eski geçerli pasaportu götürmemek.",
  ],
  faqs: [
    {
      question: "2026'da 10 yıllık pasaport ne kadar?",
      answer: "13.410,40 TL harç ve 1.351 TL defter bedeli, toplam 14.761,40 TL.",
    },
    {
      question: "Öğrenciler pasaport harcı öder mi?",
      answer:
        "Öğrenci olduğunu belgeleyenlere 25 yaşını doldurana kadar harçsız pasaport verilir; yalnızca defter bedeli ödenir.",
    },
    {
      question: "Yeşil pasaport için ne ödenir?",
      answer: "Hususi (yeşil) ve hizmet (gri) pasaportta harç alınmaz, yalnızca defter bedeli ödenir. Başvuru il nüfus müdürlüğüne yapılır.",
    },
    {
      question: "Pasaport ne zaman elime geçer?",
      answer:
        "Pasaport Ankara'da basılıp PTT kargoyla gönderilir; süre yoğunluğa ve adrese göre değişir. Yakın tarihli yolculuğunuz varsa başvuruda belge göstererek öncelikli basım isteyin.",
    },
  ],
  whenToGetHelp:
    "Yurt dışı çıkış yasağı, adli kontrol veya velayet anlaşmazlığı nedeniyle pasaport alamıyorsanız bir avukata danışın.",
  sources: [
    { label: "NVİ — Pasaport başvurusu, gerekli belgeler ve randevu", href: NVI_PASAPORT },
    { label: "NVİ — Kimlik, sürücü belgesi ve pasaport için gerekli belgeler", href: NVI_BELGELER },
    { label: "NVİ — 2026 yılı harç ve hizmet bedelleri", href: NVI_UCRET },
    { label: "NVİ randevu sistemi", href: "https://randevu.nvi.gov.tr/" },
  ],
  lastVerified: "2026-12-11",
  related: ["kimlik-karti-yenileme", "ehliyet-yenileme"],
};
