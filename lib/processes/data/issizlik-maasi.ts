import type { Process } from "../types";

const ISKUR = "https://www.iskur.gov.tr/is-arayan/issizlik-sigortasi/issizlik-odenegi/";
const ISKUR_SSS = "https://www.iskur.gov.tr/sikca-sorulan-sorular/issizlik-sigortasi/";

export const issizlikMaasi: Process = {
  slug: "issizlik-maasi-basvurusu",
  category: "is",
  status: "yayinda",
  title: "İşsizlik maaşı başvurusu",
  h1: "İşsizlik maaşı nasıl alınır? Şartlar, süre ve başvuru (2026)",
  metaTitle: "İşsizlik maaşı başvurusu 2026: şartlar, kaç ay, nasıl başvurulur",
  metaDescription:
    "İşsizlik ödeneği için 600 gün ve 120 gün şartı, kaç ay ödendiği (180–300 gün), 30 günlük başvuru süresi ve e-Devlet'ten başvuru adımları.",
  keywords: ["işsizlik maaşı başvurusu", "işsizlik maaşı şartları", "işsizlik ödeneği kaç ay", "işsizlik maaşı e-devlet"],
  quick: {
    answer:
      "İşten kendi isteğiniz ve kusurunuz dışında çıkarıldıysanız, son 3 yılda 600 gün primle ve son 120 gün kesintisiz çalıştıysanız, fesihten sonraki 30 gün içinde e-Devlet'ten veya İŞKUR'a başvurun.",
    duration: "180, 240 veya 300 gün ödenir",
    where: "e-Devlet veya İŞKUR",
    cost: "Başvuru ücretsiz",
  },
  tool: { label: "İşsizlik maaşımı hesapla", href: "/araclar/issizlik-maasi-hesaplama" },
  questions: [
    {
      id: "cikis",
      label: "İşten nasıl ayrıldınız?",
      options: [
        { value: "isveren", label: "İşveren çıkardı (kusurum yok)" },
        { value: "hakli", label: "Haklı nedenle ben feshettim (maaş ödenmedi vb.)" },
        { value: "istifa", label: "Kendi isteğimle istifa ettim" },
        { value: "kusur", label: "Ahlak/iyi niyet kuralları gerekçesiyle (kod 29) çıkarıldım" },
      ],
    },
    {
      id: "prim",
      label: "Son 3 yılda kaç gün prim ödendi?",
      options: [
        { value: "az", label: "600 günden az" },
        { value: "600", label: "600–899 gün" },
        { value: "900", label: "900–1079 gün" },
        { value: "1080", label: "1080 gün ve üzeri" },
      ],
    },
  ],
  documents: [
    {
      id: "edevlet",
      label: "e-Devlet şifresi",
      detail: "Başvuru için ayrıca belge gerekmez; işten ayrılış bildirgesi işverenden SGK'ya elektronik gider.",
    },
    { id: "iban", label: "Kendi adınıza bir banka hesabı / IBAN", detail: "Ödemeler İŞKUR'un anlaşmalı bankası üzerinden yapılır." },
    {
      id: "fesih-delil",
      label: "Haklı fesih gerekçenizi gösteren belgeler",
      detail: "Ödenmeyen maaş dökümü, ihtarname, yazışmalar. Fesih bildiriminizde gerekçe açıkça yazmalı.",
      when: [{ q: "cikis", in: ["hakli"] }],
    },
  ],
  steps: [
    {
      title: "Uygun olup olmadığınızı kontrol edin",
      detail:
        "Üç şart birlikte aranır: işsizlik kendi isteğiniz ve kusurunuz dışında olmalı, son 120 gün hizmet akdiyle çalışmış olmalısınız, son 3 yılda en az 600 gün işsizlik sigortası primi ödenmiş olmalı.",
    },
    {
      title: "30 gün içinde başvurun",
      detail:
        "Fesihten sonraki 30 gün içinde e-Devlet'te 'İŞKUR İşsizlik Ödeneği Başvurusu' hizmetinden veya en yakın İŞKUR birimine giderek başvurun. Geç kalınan günler toplam hak sürenizden düşülür.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
    },
    {
      title: "Sonucu takip edin",
      detail:
        "İŞKUR işverenin bildirdiği çıkış kodunu ve prim günlerinizi kontrol eder. Sonuç e-Devlet'te ve İŞKUR'da görünür.",
      channel: "online",
    },
    {
      title: "Ödeme ve iş arama yükümlülükleri",
      detail:
        "Ödenek aylık olarak hesabınıza yatar. Bu sürede İŞKUR'un önerdiği işleri ve eğitimleri geçerli neden olmadan reddederseniz ödenek kesilebilir. Yeni bir işe girerseniz İŞKUR'a bildirin.",
    },
    {
      title: "Başvurunuz reddedildiyse",
      detail:
        "Genelde neden işverenin yanlış çıkış kodu bildirmesidir. Önce işverenden düzeltme isteyin; olmazsa İŞKUR'a itiraz edin ve gerekirse arabulucuya/iş mahkemesine başvurun.",
      when: [{ q: "cikis", in: ["hakli", "kusur"] }],
    },
  ],
  feeRules: [],
  mistakes: [
    "30 günü kaçırmak: geç kalınan her gün ödenek süresinden düşülür.",
    "İstifa dilekçesi imzalamak: kendi isteğinizle ayrılmış sayılırsanız işsizlik maaşı alamazsınız.",
    "Haklı fesihte gerekçeyi yazılı bildirmemek: işveren 'istifa' kodu verirse başvuru reddedilir.",
    "Ödenek alırken kayıt dışı çalışmak: tespit edilirse ödenen tutar faiziyle geri istenir.",
  ],
  faqs: [
    {
      question: "İşsizlik maaşı kaç ay ödenir?",
      answer: "Son 3 yılda 600 gün prim için 180 gün (6 ay), 900 gün için 240 gün (8 ay), 1080 gün için 300 gün (10 ay).",
    },
    {
      question: "İşsizlik maaşı ne kadar?",
      answer:
        "Son 4 aylık brüt kazançlarınızın günlük ortalamasının %40'ı; ancak brüt asgari ücretin %80'ini geçemez. Kesin tutar için hesaplayıcımızı kullanın.",
    },
    {
      question: "İstifa edersem işsizlik maaşı alabilir miyim?",
      answer:
        "Kendi isteğinizle istifa ederseniz hayır. Ancak maaşınız ödenmediği gibi İş Kanunu'ndaki haklı bir nedenle sözleşmeyi siz feshettiyseniz başvurabilirsiniz.",
    },
  ],
  legalBasis: [{ label: "4447 sayılı İşsizlik Sigortası Kanunu, m.50–51" }],
  whenToGetHelp:
    "İşveren çıkış kodunu yanlış bildirdiyse ya da tazminatlarınız ödenmediyse, önce zorunlu arabuluculuğa başvurmanız gerekir; tutar yüksekse bir avukata danışın.",
  sources: [
    { label: "İŞKUR — İşsizlik ödeneği", href: ISKUR },
    { label: "İŞKUR — İşsizlik sigortası sık sorulan sorular", href: ISKUR_SSS },
  ],
  lastVerified: "2026-12-11",
  related: ["tapu-devri"],
};
