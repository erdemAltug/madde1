import type { Process } from "../types";

const IS_K = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4857.pdf";
const ARABULUCULUK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.7036.pdf";

export const istenCikarilma: Process = {
  slug: "isten-cikarilinca-ne-yapilir",
  category: "is",
  status: "yayinda",
  title: "İşten çıkarıldım: ne yapmalıyım?",
  h1: "İşten çıkarıldınız mı? Haklarınız ve atmanız gereken adımlar (2026)",
  metaTitle: "İşten çıkarılınca ne yapılır 2026: kıdem, ihbar, işsizlik maaşı, arabulucu",
  metaDescription:
    "İşten çıkarıldığınızda ilk gün yapmanız gerekenler: istifa dilekçesi imzalamamak, kıdem ve ihbar tazminatı, işsizlik maaşı, işe iade için 1 aylık süre ve zorunlu arabuluculuk.",
  keywords: ["işten çıkarıldım ne yapmalıyım", "işten çıkarılınca haklarım", "işe iade davası süre", "kıdem tazminatı şartları"],
  quick: {
    answer:
      "İstifa veya ibraname imzalamayın, çıkış kodunu e-Devlet'ten kontrol edin, 30 gün içinde işsizlik maaşına başvurun. Tazminat ya da işe iade için önce arabulucuya gidin; işe iadede süre fesihten itibaren 1 aydır.",
    duration: "İşe iade: 1 ay · İşsizlik maaşı: 30 gün",
    where: "e-Devlet, İŞKUR, adliye arabuluculuk bürosu",
    cost: "Arabuluculuk ilk oturumu ücretsiz",
  },
  tool: { label: "Kıdem ve ihbar tazminatımı hesapla", href: "/araclar/kidem-ihbar-tazminati-hesaplama" },
  questions: [
    {
      id: "kidem",
      label: "Bu işyerinde ne kadar çalıştınız?",
      options: [
        { value: "1alti", label: "1 yıldan az" },
        { value: "1ustu", label: "1 yıl veya daha fazla" },
      ],
    },
    {
      id: "isyeri",
      label: "İşyerinde 30 veya daha fazla çalışan var mı?",
      options: [
        { value: "evet", label: "Evet" },
        { value: "hayir", label: "Hayır / bilmiyorum" },
      ],
    },
    {
      id: "odeme",
      label: "Haklarınız ödendi mi?",
      options: [
        { value: "hayir", label: "Hayır / eksik ödendi" },
        { value: "evet", label: "Evet, tamamı ödendi" },
      ],
    },
  ],
  documents: [
    { id: "fesih", label: "Fesih bildirimi (yazılıysa)", detail: "Gerekçe yazılı değilse bunu not edin; işe iade için önemlidir." },
    { id: "bordro", label: "Son maaş bordroları ve banka dökümleri" },
    { id: "sgk", label: "SGK hizmet dökümü ve işten ayrılış kodu", eDevlet: true },
    { id: "delil", label: "Fazla mesai, izin ve yazışmalara dair kayıtlar (mesaj, e-posta, puantaj)" },
  ],
  steps: [
    {
      title: "Hiçbir şey imzalamadan önce okuyun",
      detail:
        "İstifa dilekçesi, 'tüm haklarımı aldım' yazan ibraname veya tarihsiz belge imzalamayın. Baskı varsa imza yanına 'ihtirazi kayıtla' yazın.",
    },
    {
      title: "Çıkış kodunu kontrol edin",
      detail: "e-Devlet'te 'SGK Tescil ve Hizmet Dökümü'nden işten ayrılış kodunuza bakın. Yanlışsa itiraz edeceğiniz konuyu not alın.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
    },
    {
      title: "30 gün içinde işsizlik maaşına başvurun",
      detail: "Şartları taşıyorsanız fesihten sonraki 30 gün içinde e-Devlet'ten başvurun.",
      channel: "e-devlet",
      link: { label: "İşsizlik maaşı süreci", href: "/surec/issizlik-maasi-basvurusu" },
    },
    {
      title: "Tazminatınızı hesaplayın",
      detail: "1 yılı doldurduysanız kıdem tazminatı, ayrıca ihbar süresi verilmediyse ihbar tazminatı, kullanılmayan izin ve ödenmemiş fazla mesai alacağınız olabilir.",
      when: [{ q: "kidem", in: ["1ustu"] }],
    },
    {
      title: "İşe iade için 1 ay içinde arabulucuya başvurun",
      detail:
        "30+ çalışanlı işyerinde 6 aydan fazla kıdeminiz varsa ve fesih geçerli bir nedene dayanmıyorsa işe iade isteyebilirsiniz. Fesih bildiriminden itibaren 1 ay içinde arabulucuya başvurmak zorunludur.",
      when: [{ q: "isyeri", in: ["evet"] }],
    },
    {
      title: "Alacaklar için arabuluculuk",
      detail:
        "Kıdem, ihbar, maaş, izin ve fazla mesai alacakları için dava açmadan önce adliyedeki arabuluculuk bürosuna başvurun. Anlaşma olmazsa iş mahkemesinde dava açılır.",
      channel: "sahsen",
      when: [{ q: "odeme", in: ["hayir"] }],
    },
  ],
  feeRules: [],
  mistakes: [
    "Baskı altında istifa dilekçesi imzalamak: kıdem tazminatı ve işsizlik maaşı hakkını kaybettirebilir.",
    "İşe iade için 1 aylık süreyi kaçırmak.",
    "Tüm haklar ödenmeden 'ibraname' imzalamak.",
    "Fazla mesai ve maaş ödemelerine dair delilleri saklamamak.",
  ],
  faqs: [
    {
      question: "Kıdem tazminatı için kaç yıl çalışmak gerekir?",
      answer: "Aynı işverende en az 1 yıl çalışmış ve haklı neden olmadan çıkarılmış olmanız gerekir.",
    },
    {
      question: "İşe iade davası için süre ne kadar?",
      answer: "Fesih bildiriminin tebliğinden itibaren 1 ay içinde arabulucuya başvurulmalıdır; anlaşma olmazsa son tutanaktan itibaren 2 hafta içinde dava açılır.",
    },
  ],
  legalBasis: [
    { label: "4857 sayılı İş Kanunu, m.17–21 (ihbar, geçerli fesih, işe iade)" },
    { label: "7036 sayılı İş Mahkemeleri Kanunu, m.3 (zorunlu arabuluculuk)" },
  ],
  whenToGetHelp: "İşe iade veya yüksek tutarlı tazminat söz konusuysa arabuluculuk görüşmesinden önce bir iş hukuku avukatına danışın.",
  sources: [
    { label: "4857 sayılı İş Kanunu (mevzuat.gov.tr)", href: IS_K },
    { label: "7036 sayılı İş Mahkemeleri Kanunu (mevzuat.gov.tr)", href: ARABULUCULUK },
  ],
  lastVerified: "2026-12-11",
  related: ["issizlik-maasi-basvurusu", "icra-takibine-itiraz"],
};
