import type { Process } from "../types";

const TKGM_SATIS = "https://www.tkgm.gov.tr/en/node/206";
const TKGM_SSS = "https://m.tkgm.gov.tr/sss";
const WEBTAPU = "https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/web-tapu";

export const tapuDevri: Process = {
  slug: "tapu-devri",
  category: "gayrimenkul",
  status: "yayinda",
  title: "Tapu devri (ev, arsa satışı)",
  h1: "Tapu devri nasıl yapılır? Harç, belgeler ve randevu (2026)",
  metaTitle: "Tapu devri nasıl yapılır 2026: tapu harcı, gerekli belgeler, randevu",
  metaDescription:
    "Ev veya arsa satışında tapu harcı (alıcı ve satıcı ayrı ayrı binde 20), döner sermaye, gerekli belgeler, Web Tapu başvurusu ve randevu adımları.",
  keywords: ["tapu devri", "tapu harcı 2026", "tapu devri için gerekli belgeler", "web tapu başvuru", "tapu masrafı kim öder"],
  quick: {
    answer:
      "Web Tapu'dan başvurun, harç ve döner sermayeyi e-Tahsilat'la ödeyin, randevu saatinde alıcı ve satıcı kimlikleriyle tapu müdürlüğünde imza atın.",
    duration: "Başvurudan imzaya genelde birkaç gün",
    where: "Web Tapu + tapu müdürlüğü",
    cost: "Satış bedelinin %2'si alıcıdan, %2'si satıcıdan + döner sermaye",
  },
  questions: [
    {
      id: "rol",
      label: "Siz hangi taraftasınız?",
      options: [
        { value: "satici", label: "Satıcıyım" },
        { value: "alici", label: "Alıcıyım" },
      ],
    },
    {
      id: "tur",
      label: "Taşınmaz ne?",
      options: [
        { value: "yapi", label: "Ev, daire, dükkân" },
        { value: "arsa", label: "Arsa / tarla" },
      ],
    },
    {
      id: "vekil",
      label: "İşlemi vekil mi yapacak?",
      options: [
        { value: "hayir", label: "Hayır, kendimiz" },
        { value: "evet", label: "Evet, vekâletle" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Alıcı ve satıcının fotoğraflı kimlikleri" },
    { id: "tapu", label: "Tapu senedi veya taşınmazın ada/parsel bilgileri" },
    {
      id: "emlak",
      label: "Emlak beyan değerini gösteren yazı",
      detail: "Belediyenin emlak servisinden alınır; birçok belediyede e-Devlet'ten de görülebilir.",
      eDevlet: true,
    },
    {
      id: "dask",
      label: "Geçerli zorunlu deprem sigortası (DASK) poliçesi",
      when: [{ q: "tur", in: ["yapi"] }],
    },
    { id: "foto", label: "Taraflar için son 6 ayda çekilmiş fotoğraf (sistemde yoksa)" },
    {
      id: "vekalet",
      label: "Noterden düzenlenmiş satış yetkili vekâletname",
      when: [{ q: "vekil", in: ["evet"] }],
    },
  ],
  steps: [
    {
      title: "Web Tapu'dan başvurun",
      detail:
        "Taşınmaz sahibi (veya vekili) e-Devlet şifresiyle Web Tapu'ya girip satış başvurusu oluşturur. Satış bedelini gerçek değeriyle beyan edin.",
      channel: "online",
      link: { label: "Web Tapu", href: WEBTAPU },
    },
    {
      title: "Harç ve döner sermayeyi ödeyin",
      detail:
        "Başvuru işleme alınınca telefonunuza e-Tahsilat seri numarası gelir. Alıcı ve satıcı kendi harçlarını online ya da bankadan öder.",
      channel: "banka",
    },
    {
      title: "Randevuya gidip imzalayın",
      detail:
        "SMS ile bildirilen randevu saatinde alıcı ve satıcı kimlikleriyle tapu müdürlüğüne gider, resmi senedi imzalar.",
      channel: "sahsen",
    },
    {
      title: "Ödemeyi güvenli yapın ve tapuyu kontrol edin",
      detail:
        "Satış bedelini mümkünse banka üzerinden açıklamalı gönderin. İmzadan sonra yeni tapu e-Devlet'te alıcı adına görünür.",
      channel: "e-devlet",
    },
  ],
  feeRules: [],
  mistakes: [
    "Satış bedelini düşük göstermek: harç azalır ama vergi incelemesinde ceza ve fark harcı çıkar; alıcı da ileride satarken değer artış kazancı vergisiyle karşılaşabilir.",
    "Kapora veya bedeli tapudan önce elden ödemek.",
    "Taşınmaz üzerindeki ipotek, haciz veya şerhi kontrol etmemek: Web Tapu'dan tapu kaydını mutlaka görün.",
    "DASK poliçesinin süresinin dolmuş olması: işlem başlamaz.",
  ],
  faqs: [
    {
      question: "Tapu harcını kim öder?",
      answer: "Kanuna göre alıcı ve satıcı ayrı ayrı binde 20 (%2) öder. Taraflar aralarında farklı anlaşabilir ama tapu müdürlüğü her iki harcın da yatırılmasını ister.",
    },
    {
      question: "Tapu harcı neye göre hesaplanır?",
      answer: "Beyan edilen satış bedeline göre; ancak bu bedel emlak vergi değerinden düşük olamaz.",
    },
    {
      question: "Döner sermaye ücreti ne kadar?",
      answer: "Her yıl tarifeyle belirlenir ve ile göre değişir. Web Tapu başvurusunda size gösterilen tutarı esas alın.",
    },
  ],
  legalBasis: [{ label: "492 sayılı Harçlar Kanunu, 4 sayılı tarife 20-a" }],
  whenToGetHelp:
    "Taşınmazda haciz, ipotek veya paylı mülkiyet varsa ya da miras yoluyla gelen bir taşınmazı satıyorsanız işlemden önce bir avukata danışın.",
  sources: [
    { label: "TKGM — Satış işlemleri için gerekli belgeler ve ücret", href: TKGM_SATIS },
    { label: "TKGM — Sık sorulan sorular", href: TKGM_SSS },
    { label: "TKGM — Web Tapu", href: WEBTAPU },
  ],
  lastVerified: "2026-12-11",
  related: ["issizlik-maasi-basvurusu"],
};
