import type { Process } from "../types";

const TMK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf";

export const anlasmaliBosanma: Process = {
  slug: "anlasmali-bosanma",
  category: "aile-miras",
  status: "yayinda",
  title: "Anlaşmalı boşanma",
  h1: "Anlaşmalı boşanma nasıl yapılır? Şartlar, protokol ve duruşma",
  metaTitle: "Anlaşmalı boşanma 2026: şartlar, protokol, süre ve adımlar",
  metaDescription:
    "Anlaşmalı boşanma için en az 1 yıllık evlilik, eşlerin birlikte başvurusu ya da kabulü, boşanma protokolü (velayet, nafaka, mal paylaşımı) ve tek celsede duruşma.",
  keywords: ["anlaşmalı boşanma", "anlaşmalı boşanma şartları", "boşanma protokolü", "anlaşmalı boşanma ne kadar sürer"],
  quick: {
    answer:
      "Evlilik en az 1 yıl sürdüyse, eşler velayet, nafaka ve mal paylaşımında anlaştıkları bir protokolle aile mahkemesine başvurur; hâkim eşleri bizzat dinler ve uygun bulursa boşanmaya karar verir.",
    duration: "Genelde tek duruşma",
    where: "Aile mahkemesi",
    cost: "Dava harcı ve masraflar",
  },
  questions: [
    {
      id: "sure",
      label: "Evlilik ne kadar sürdü?",
      options: [
        { value: "1ustu", label: "1 yıl veya daha fazla" },
        { value: "1alti", label: "1 yıldan az" },
      ],
    },
    {
      id: "cocuk",
      label: "Ortak çocuğunuz var mı?",
      options: [
        { value: "evet", label: "Evet" },
        { value: "hayir", label: "Hayır" },
      ],
    },
  ],
  documents: [
    { id: "dilekce", label: "Boşanma dava dilekçesi" },
    {
      id: "protokol",
      label: "İki eşin imzaladığı boşanma protokolü",
      detail: "Nafaka, tazminat, mal paylaşımı ve (varsa) velayet ile çocukla kişisel ilişki açıkça yazılmalı.",
    },
    { id: "kimlik", label: "Eşlerin kimlikleri" },
    { id: "nufus", label: "Nüfus kayıt örneği", eDevlet: true },
  ],
  steps: [
    {
      title: "Şartı kontrol edin",
      detail:
        "Anlaşmalı boşanma için evliliğin en az 1 yıl sürmüş olması gerekir. Daha kısa sürdüyse çekişmeli boşanma yoluna gidilir.",
    },
    {
      title: "Protokolü hazırlayın",
      detail:
        "Mal paylaşımı, nafaka, maddi-manevi tazminat ve varsa velayet ile çocukla görüşme günlerini net yazın. Belirsiz maddeler ileride dava konusu olur.",
      when: [{ q: "sure", in: ["1ustu"] }],
    },
    {
      title: "Çocukla ilgili düzenleme",
      detail: "Hâkim çocuğun üstün yararına aykırı gördüğü maddeleri değiştirebilir. İştirak nafakası ve kişisel ilişki düzenlemesini gerçekçi yazın.",
      when: [{ q: "cocuk", in: ["evet"] }],
    },
    {
      title: "Aile mahkemesine başvurun",
      detail: "Dilekçe ve protokolle aile mahkemesine (yoksa asliye hukuk mahkemesine) başvurun, harç ve masrafları yatırın.",
      channel: "sahsen",
    },
    {
      title: "Duruşmaya iki eş birlikte katılın",
      detail: "Hâkim eşleri bizzat dinler, iradelerinin serbest olduğuna kanaat getirirse boşanmaya karar verir. Karar kesinleşince nüfusa işlenir.",
      channel: "sahsen",
    },
  ],
  feeRules: [],
  mistakes: [
    "Protokolde mal paylaşımını boş bırakmak: sonradan ayrı dava gerekir.",
    "Evlilik 1 yılı doldurmadan anlaşmalı boşanma açmak.",
    "Duruşmaya eşlerden birinin gelmemesi: anlaşmalı boşanma kararı verilemez.",
  ],
  faqs: [
    {
      question: "Anlaşmalı boşanma ne kadar sürer?",
      answer: "Mahkemenin yoğunluğuna göre değişir; genelde tek duruşmada karar verilir. Kararın kesinleşmesi için tebliğ ve itiraz süreleri beklenir.",
    },
    {
      question: "Avukatsız anlaşmalı boşanma olur mu?",
      answer: "Evet, eşler kendileri başvurabilir. Ancak protokolün eksiksiz olması için hukuki destek almak sık yapılan hataları önler.",
    },
  ],
  legalBasis: [{ label: "4721 sayılı Türk Medeni Kanunu, m.166/3" }],
  whenToGetHelp: "Taşınmaz, şirket, yüksek tutarlı mal paylaşımı veya velayet konusunda tereddüt varsa protokolü imzalamadan önce bir avukata danışın.",
  sources: [{ label: "Türk Medeni Kanunu (mevzuat.gov.tr)", href: TMK }],
  lastVerified: "2026-12-11",
  related: ["veraset-ilami-ve-miras"],
};
