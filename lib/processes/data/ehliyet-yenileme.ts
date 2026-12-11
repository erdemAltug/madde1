import type { Process } from "../types";

const NVI_BELGELER = "https://nvi.gov.tr/erzurum/tc-kimlik-karti-surucu-belgesi-ve-pasaport-basvurusu-icin-gerekli-belgeler";
const NVI_UCRET = "https://nvi.gov.tr/edirne/2026-yili-harc-ve-hizmet-bedelleri";
const NVI_SURUCU = "https://www.nvi.gov.tr/kars/surucu-belgesi";

export const ehliyetYenileme: Process = {
  slug: "ehliyet-yenileme",
  category: "kimlik-seyahat",
  status: "yayinda",
  title: "Ehliyet yenileme ve kayıp ehliyet",
  h1: "Ehliyet nasıl yenilenir? Sağlık raporu, ücret ve belgeler (2026)",
  metaTitle: "Ehliyet yenileme 2026: ücret, sağlık raporu, gerekli belgeler",
  metaDescription:
    "Süresi dolan, kaybolan veya yıpranan ehliyet için 2026 yenileme ücreti (2.115 TL), sürücü sağlık raporu, gerekli belgeler ve randevu adımları.",
  keywords: [
    "ehliyet yenileme",
    "ehliyet yenileme ücreti 2026",
    "kayıp ehliyet",
    "ehliyet sağlık raporu",
    "sürücü belgesi yenileme",
  ],
  quick: {
    answer:
      "Sürücü sağlık raporu alın, değerli kâğıt bedeli ve vakıf payını yatırın, randevuyla nüfus müdürlüğünde başvurun. Yenilemede harç alınmaz.",
    duration: "Sağlık raporu + randevu; başvuru kısa sürer",
    where: "Nüfus müdürlüğü (randevuyla)",
  },
  questions: [
    {
      id: "neden",
      label: "Neden yeniliyorsunuz?",
      options: [
        { value: "sure", label: "Süresi doldu / dolmak üzere" },
        { value: "kayip", label: "Kaybettim / çalındı" },
        { value: "yipranma", label: "Yıprandı veya kimlik bilgim değişti" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Kimlik belgesi" },
    {
      id: "eski",
      label: "Mevcut sürücü belgeniz",
      when: [{ q: "neden", in: ["sure", "yipranma"] }],
    },
    {
      id: "rapor",
      label: "Sürücü sağlık raporu",
      detail:
        "Aile hekiminden, devlet hastanesinden veya yetkili özel sağlık kuruluşundan alınır; sisteme elektronik olarak işlenir.",
    },
    { id: "foto", label: "Son 6 ayda çekilmiş 1 adet biyometrik fotoğraf" },
    {
      id: "kan",
      label: "Kan grubunu gösteren belge veya yazılı beyan",
      detail: "Sağlık raporunda yazıyorsa ayrıca gerekmez.",
    },
    {
      id: "ucret",
      label: "Değerli kâğıt bedeli ve vakıf payının ödenmesi",
    },
    {
      id: "adli-sicil",
      label: "Adli sicil kaydı",
      detail: "Ayrıca belge getirmenize gerek yok; sistemden elektronik olarak kontrol edilir.",
    },
  ],
  steps: [
    {
      title: "Sürücü sağlık raporu alın",
      detail: "Aile hekiminize veya bir hastaneye gidin. Rapor sisteme elektronik olarak işlenir.",
      channel: "sahsen",
    },
    {
      title: "Ücreti yatırın",
      detail: "Değerli kâğıt bedeli ve vakıf payını anlaşmalı bankalar, PTT, vergi dairesi veya Dijital Vergi Dairesi üzerinden ödeyin.",
      channel: "banka",
      link: { label: "Dijital Vergi Dairesi", href: "https://dijital.gib.gov.tr" },
    },
    {
      title: "Randevu alın",
      detail:
        "randevu.nvi.gov.tr, e-Devlet, NVİ Mobil veya Alo 199 üzerinden. Her işlem için ayrı randevu gerekir; randevudan en az yarım saat önce merkezde olun.",
      channel: "randevu",
      link: { label: "randevu.nvi.gov.tr", href: "https://randevu.nvi.gov.tr/" },
    },
    {
      title: "Nüfus müdürlüğünde başvurun ve ehliyetinizi alın",
      detail: "Belgelerinizle başvurun. Yeni sürücü belgeniz basıldıktan sonra size teslim edilir.",
      channel: "sahsen",
    },
  ],
  feeRules: [{ fees: ["ehliyet-degerli-kagit", "ehliyet-vakif"] }],
  mistakes: [
    "Sağlık raporu almadan randevuya gitmek: rapor sistemde görünmeden işlem yapılamaz.",
    "Yenilemede harç ödemek: yeni tip ehliyetin yenilenmesinde yalnızca değerli kâğıt bedeli ve vakıf payı ödenir.",
    "Birden fazla işlem için tek randevu almak: her işlem ayrı randevu ister.",
  ],
  faqs: [
    {
      question: "Ehliyet yenileme ücreti 2026'da ne kadar?",
      answer: "Yeni tip sürücü belgesinin yenilenmesi: 1.690 TL değerli kâğıt bedeli + 425 TL vakıf hizmet bedeli = 2.115 TL. Harç alınmaz.",
    },
    {
      question: "Ehliyet kaç yılda bir yenilenir?",
      answer: "Yeni tip sürücü belgelerinin geçerlilik süresi sınıfına göre 5 veya 10 yıldır; süre dolunca yeni sağlık raporuyla yenilenir.",
    },
    {
      question: "Sağlık raporunu nereden alırım?",
      answer: "Aile hekiminizden, devlet hastanelerinden veya yetkili özel poliklinik ve hastanelerden alabilirsiniz.",
    },
  ],
  sources: [
    { label: "NVİ — Sürücü belgesi yenilemede gerekli belgeler", href: NVI_BELGELER },
    { label: "NVİ — Sürücü belgesi işlemleri", href: NVI_SURUCU },
    { label: "NVİ — 2026 yılı harç ve hizmet bedelleri", href: NVI_UCRET },
  ],
  lastVerified: "2026-12-11",
  related: ["kimlik-karti-yenileme", "pasaport-alma"],
};
