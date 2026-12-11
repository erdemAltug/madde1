import type { Process } from "../types";

export const nikah: Process = {
  slug: "evlilik-nikah-basvurusu",
  category: "aile-miras",
  status: "yayinda",
  title: "Evlilik (nikâh) başvurusu",
  h1: "Nikâh başvurusu nasıl yapılır? Belgeler, sağlık raporu ve adımlar",
  metaTitle: "Nikâh başvurusu 2026: gerekli belgeler, sağlık raporu, nikâh tarihi",
  metaDescription:
    "Belediye evlendirme memurluğuna nikâh başvurusu için gerekli belgeler, evlilik sağlık raporu, fotoğraflar, tanıklar ve nikâh günü yapılacaklar.",
  keywords: ["nikah başvurusu", "evlilik için gerekli belgeler", "nikah sağlık raporu", "nikah işlemleri"],
  quick: {
    answer:
      "Sağlık raporu alın, kimlik ve fotoğraflarla belediye evlendirme memurluğuna birlikte başvurun, nikâh tarihini belirleyin; nikâh günü iki tanıkla gelin.",
    duration: "Başvurudan nikâha birkaç gün–birkaç hafta",
    where: "Belediye evlendirme memurluğu",
    cost: "Belediyeye göre değişir",
  },
  questions: [
    {
      id: "yabanci",
      label: "Eşlerden biri yabancı uyruklu mu?",
      options: [
        { value: "hayir", label: "Hayır" },
        { value: "evet", label: "Evet" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Her iki eşin kimlik kartı" },
    { id: "foto", label: "Her eşten vesikalık/biyometrik fotoğraflar", detail: "Adedini belediyenize sorun; genelde 4–6 adet." },
    { id: "rapor", label: "Evlilik sağlık raporu", detail: "Aile hekimi veya hastaneden alınır." },
    { id: "beyan", label: "Evlenme beyannamesi", detail: "Evlendirme memurluğunda doldurulur." },
    {
      id: "bekarlik",
      label: "Yabancı eş için evlenme ehliyet belgesi (apostilli, tercümeli) ve pasaport",
      when: [{ q: "yabanci", in: ["evet"] }],
    },
  ],
  steps: [
    { title: "Sağlık raporu alın", detail: "Aile hekiminize başvurun; bazı testler için hastaneye yönlendirilebilirsiniz.", channel: "sahsen" },
    {
      title: "Evlendirme memurluğuna başvurun",
      detail: "Eşler birlikte, belgelerle belediyeye gider; beyanname doldurulur ve nikâh tarihi belirlenir.",
      channel: "sahsen",
    },
    { title: "Ücreti ödeyin", detail: "Nikâh ücreti ve salon tercihi belediyeye göre değişir." },
    {
      title: "Nikâh günü",
      detail: "Eşler kimlikleri ve 2 reşit tanıkla gelir. Nikâhtan sonra aile cüzdanı verilir, evlilik nüfusa işlenir.",
      channel: "sahsen",
    },
  ],
  feeRules: [],
  mistakes: ["Tanıkların kimliğini unutması.", "Sağlık raporunun süresinin geçmesi.", "Yabancı eşin belgelerinin apostil/tercüme eksiği."],
  faqs: [
    {
      question: "Nikâhta kaç tanık gerekir?",
      answer: "İki reşit tanık gerekir (TMK m.142).",
    },
  ],
  legalBasis: [{ label: "4721 sayılı Türk Medeni Kanunu, m.134–144" }],
  sources: [{ label: "Türk Medeni Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf" }],
  lastVerified: "2026-12-11",
  related: ["anlasmali-bosanma", "veraset-ilami-ve-miras"],
};
