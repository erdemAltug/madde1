import type { Process } from "../types";

export const sahisSirketi: Process = {
  slug: "sahis-sirketi-kurma",
  category: "is-kurma",
  status: "yayinda",
  title: "Şahıs şirketi kurma",
  h1: "Şahıs şirketi nasıl kurulur? Vergi kaydı, oda kaydı ve ilk adımlar",
  metaTitle: "Şahıs şirketi kurma 2026: e-Devlet'ten işe başlama, Bağ-Kur, fatura",
  metaDescription:
    "Şahıs şirketi açmak için vergi dairesine işe başlama başvurusu, esnaf odası veya ticaret sicili kaydı, Bağ-Kur, e-Arşiv fatura ve muhasebeci seçimi.",
  keywords: ["şahıs şirketi kurma", "şahıs şirketi nasıl açılır", "e-devlet işe başlama", "serbest meslek vergi kaydı"],
  quick: {
    answer:
      "e-Devlet/GİB üzerinden işe başlama başvurusu yapın, vergi dairesi yoklamasından sonra esnaf odası veya ticaret siciline kaydolun; Bağ-Kur kaydınız otomatik açılır.",
    duration: "Genelde birkaç gün",
    where: "e-Devlet / GİB, vergi dairesi, oda",
    cost: "Oda kayıt ve muhasebe ücretleri",
  },
  questions: [
    {
      id: "tur",
      label: "Ne iş yapacaksınız?",
      options: [
        { value: "esnaf", label: "Ticaret / esnaflık (ürün satışı, dükkân)" },
        { value: "serbest", label: "Serbest meslek (yazılım, danışmanlık, tasarım)" },
      ],
    },
    {
      id: "yer",
      label: "İş yeri adresiniz?",
      options: [
        { value: "ev", label: "Ev adresim" },
        { value: "isyeri", label: "Kiralık iş yeri / ofis" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Kimlik ve e-Devlet şifresi" },
    {
      id: "kira",
      label: "İş yeri kira sözleşmesi veya tapu",
      when: [{ q: "yer", in: ["isyeri"] }],
    },
    {
      id: "diploma",
      label: "Mesleki yeterlilik / diploma (gerektiren işlerde)",
      when: [{ q: "tur", in: ["serbest"] }],
    },
  ],
  steps: [
    {
      title: "Bir muhasebeciyle konuşun",
      detail: "Vergilendirme türü (basit usul, işletme defteri, serbest meslek), KDV ve genç girişimci istisnası gibi seçimler için baştan destek alın.",
    },
    {
      title: "İşe başlama başvurusu",
      detail: "Dijital Vergi Dairesi (dijital.gib.gov.tr) veya e-Devlet üzerinden mükellefiyet tesisi başvurusu yapın; vergi dairesi adresinizde yoklama yapabilir.",
      channel: "online",
      link: { label: "Dijital Vergi Dairesi", href: "https://dijital.gib.gov.tr" },
    },
    {
      title: "Oda veya sicil kaydı",
      detail: "Esnaf ve sanatkârlar ilgili esnaf odasına ve esnaf siciline; tacirler ticaret odası ve ticaret siciline kaydolur.",
      channel: "sahsen",
      when: [{ q: "tur", in: ["esnaf"] }],
    },
    {
      title: "Bağ-Kur kaydını kontrol edin",
      detail: "Vergi kaydıyla birlikte 4B sigortalılığınız başlar. e-Devlet'ten kaydı ve prim tutarını kontrol edin.",
      channel: "e-devlet",
    },
    {
      title: "Fatura düzeni kurun",
      detail: "e-Arşiv fatura/serbest meslek makbuzu için GİB portalına veya bir özel entegratöre kaydolun.",
      channel: "online",
    },
  ],
  feeRules: [],
  mistakes: [
    "Kayıt olmadan düzenli satış yapmak: vergi cezası doğabilir.",
    "Bağ-Kur primlerini takip etmemek: borç birikir ve emeklilikte sorun çıkar.",
    "Genç girişimci gibi istisnaları başvuruda belirtmemek.",
  ],
  faqs: [
    {
      question: "Şahıs şirketini evden açabilir miyim?",
      answer: "Birçok faaliyet için evet; ev adresinizi iş yeri olarak gösterebilirsiniz. Bazı faaliyetler ruhsat gerektirir.",
    },
  ],
  legalBasis: [
    { label: "213 sayılı Vergi Usul Kanunu, m.153 (işe başlamayı bildirme)" },
    { label: "5510 sayılı Kanun, m.4/1-b" },
  ],
  whenToGetHelp: "Ortaklı çalışacaksanız veya yüksek ciro bekliyorsanız limited şirket seçeneğini bir mali müşavirle değerlendirin.",
  sources: [
    { label: "Gelir İdaresi Başkanlığı", href: "https://www.gib.gov.tr/" },
    { label: "Dijital Vergi Dairesi", href: "https://dijital.gib.gov.tr" },
  ],
  lastVerified: "2026-12-11",
  related: ["emeklilik-basvurusu"],
};
