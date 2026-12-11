import type { Process } from "../types";

export const emeklilik: Process = {
  slug: "emeklilik-basvurusu",
  category: "sgk",
  status: "yayinda",
  title: "Emeklilik başvurusu",
  h1: "Ne zaman emekli olurum? Hizmet dökümü ve e-Devlet'ten emeklilik başvurusu",
  metaTitle: "Emeklilik başvurusu 2026: ne zaman emekli olurum, e-Devlet adımları",
  metaDescription:
    "e-Devlet'ten emeklilik tarihinizi sorgulayın, hizmet dökümünüzü kontrol edin, eksik günleri borçlanma ile tamamlayın ve SGK'ya emeklilik (tahsis) talebinde bulunun.",
  keywords: ["ne zaman emekli olurum", "emeklilik başvurusu e-devlet", "sgk emeklilik sorgulama", "hizmet dökümü"],
  quick: {
    answer:
      "e-Devlet'te 'Ne Zaman Emekli Olabilirim?' hizmetiyle şartlarınızı görün, hizmet dökümünü kontrol edin, şartları sağlayınca işten ayrılıp e-Devlet'ten emeklilik (tahsis) talebi verin.",
    duration: "Başvurudan sonra SGK değerlendirmesi",
    where: "e-Devlet / SGK",
    cost: "Başvuru ücretsiz",
  },
  questions: [
    {
      id: "statu",
      label: "Hangi statüde çalışıyorsunuz?",
      options: [
        { value: "4a", label: "Özel sektör çalışanı (SSK / 4A)" },
        { value: "4b", label: "Esnaf / serbest (Bağ-Kur / 4B)" },
        { value: "4c", label: "Memur (Emekli Sandığı / 4C)" },
      ],
    },
    {
      id: "eksik",
      label: "Eksik gününüz var mı?",
      options: [
        { value: "hayir", label: "Hayır / bilmiyorum" },
        { value: "evet", label: "Evet, askerlik/doğum borçlanması yapmak isteyebilirim" },
      ],
    },
  ],
  documents: [
    { id: "edevlet", label: "e-Devlet şifresi" },
    { id: "dokum", label: "SGK hizmet dökümü", eDevlet: true },
    {
      id: "borclanma",
      label: "Askerlik belgesi veya çocukların doğum bilgileri",
      detail: "Borçlanma başvurusu için gerekir; çoğu bilgi sistemden alınır.",
      when: [{ q: "eksik", in: ["evet"] }],
    },
  ],
  steps: [
    {
      title: "Emeklilik tarihinizi sorgulayın",
      detail: "e-Devlet'te 'SGK — Ne Zaman Emekli Olabilirim?' hizmeti ilk işe giriş tarihinize göre yaş, prim günü ve sigortalılık süresi şartlarını gösterir.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
    },
    {
      title: "Hizmet dökümünü kontrol edin",
      detail: "Eksik veya yanlış bildirilmiş dönemler varsa işverenden düzeltme isteyin; olmazsa hizmet tespit davası 5 yıllık süreye tabidir.",
      channel: "e-devlet",
    },
    {
      title: "Borçlanma ile eksikleri tamamlayın",
      detail: "Askerlik ve doğum borçlanması ile prim gününüzü artırabilirsiniz. Borçlanma tutarını ödedikten sonra günler hizmetinize eklenir.",
      channel: "e-devlet",
      when: [{ q: "eksik", in: ["evet"] }],
    },
    {
      title: "Emeklilik (tahsis) talebinde bulunun",
      detail: "Şartları sağladığınızda e-Devlet'ten 'Emeklilik Başvurusu' yapın. Özel sektörde maaşın bağlanması için işten ayrılmış olmanız gerekir.",
      channel: "e-devlet",
    },
    {
      title: "Bağ-Kur borcunu kapatın",
      detail: "4B'de prim borcu varsa emekli aylığı bağlanmaz; borcu kapatın veya yapılandırın.",
      when: [{ q: "statu", in: ["4b"] }],
    },
  ],
  feeRules: [],
  mistakes: [
    "Hizmet dökümünü yıllarca kontrol etmemek: eksik bildirimler için dava süresi sınırlıdır.",
    "Şartlar dolmadan işten ayrılmak.",
    "Bağ-Kur borcunu kapatmadan başvurmak.",
  ],
  faqs: [
    {
      question: "Emeklilik başvurusunu nereden yaparım?",
      answer: "e-Devlet üzerinden SGK emeklilik başvurusu hizmetinden ya da SGK il/merkez müdürlüklerinden yapılabilir.",
    },
  ],
  legalBasis: [{ label: "5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu, m.28 ve geçici maddeler" }],
  whenToGetHelp: "Eksik bildirilmiş çalışmalarınız için hizmet tespit davası düşünüyorsanız bir avukata danışın.",
  sources: [
    { label: "Sosyal Güvenlik Kurumu", href: "https://www.sgk.gov.tr/" },
    { label: "e-Devlet", href: "https://www.turkiye.gov.tr/" },
  ],
  lastVerified: "2026-12-11",
  related: ["isten-cikarilinca-ne-yapilir"],
};
