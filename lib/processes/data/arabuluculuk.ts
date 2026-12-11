import type { Process } from "../types";

export const arabuluculuk: Process = {
  slug: "arabuluculuk-basvurusu",
  category: "uyusmazlik",
  status: "yayinda",
  title: "Arabulucuya başvuru",
  h1: "Arabuluculuk nedir, nasıl başvurulur? Zorunlu olduğu davalar",
  metaTitle: "Arabuluculuk başvurusu 2026: zorunlu durumlar, süreç, ücret",
  metaDescription:
    "İş, kira, tüketici ve ticari uyuşmazlıklarda dava açmadan önce arabulucuya başvurmak zorunlu. Başvuru yeri, süreç, anlaşma belgesinin gücü ve ücret.",
  keywords: ["arabuluculuk başvurusu", "zorunlu arabuluculuk", "arabuluculuk ücreti", "arabuluculuk nasıl yapılır"],
  quick: {
    answer:
      "İş, kira, tüketici (mahkeme görevindeki) ve ticari alacak uyuşmazlıklarında dava açmadan önce adliyedeki arabuluculuk bürosuna başvurmak zorunludur. Anlaşırsanız tutanak mahkeme kararı gibi uygulanabilir.",
    duration: "Genelde birkaç hafta",
    where: "Adliye arabuluculuk bürosu",
    cost: "Anlaşma olmazsa ilk 2 saatlik ücreti Hazine öder",
  },
  questions: [
    {
      id: "konu",
      label: "Uyuşmazlık ne hakkında?",
      options: [
        { value: "is", label: "İşçi–işveren" },
        { value: "kira", label: "Kira" },
        { value: "tuketici", label: "Tüketici (hakem heyeti sınırının üstü)" },
        { value: "ticari", label: "Ticari alacak" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Kimlik belgesi" },
    { id: "karsi", label: "Karşı tarafın adı/unvanı, adresi ve iletişim bilgileri" },
    { id: "belge", label: "Talebinizi destekleyen belgeler (sözleşme, bordro, fatura, yazışma)" },
  ],
  steps: [
    {
      title: "Büroya başvurun",
      detail: "Karşı tarafın veya işin yapıldığı yerin adliyesindeki arabuluculuk bürosuna başvurun; büro bir arabulucu atar.",
      channel: "sahsen",
    },
    {
      title: "Toplantıya katılın",
      detail: "Arabulucu tarafları toplantıya çağırır; yüz yüze veya video bağlantıyla görüşme yapılabilir. Talebinizi ve sınırınızı önceden belirleyin.",
    },
    {
      title: "Anlaşma veya anlaşmazlık tutanağı",
      detail: "Anlaşırsanız imzalanan tutanak icra edilebilir niteliktedir. Anlaşamazsanız son tutanakla dava açabilirsiniz.",
    },
    {
      title: "İşe iadede süre",
      detail: "İşe iade taleplerinde fesihten itibaren 1 ay içinde başvurmak zorunludur; anlaşma olmazsa 2 hafta içinde dava açılır.",
      when: [{ q: "konu", in: ["is"] }],
    },
  ],
  feeRules: [],
  mistakes: [
    "Toplantıya geçerli mazeret olmadan katılmamak: davayı kazansanız bile yargılama giderlerinden sorumlu tutulabilirsiniz.",
    "Neyi kabul edeceğinizi düşünmeden imza atmak: anlaşma tutanağına sonradan itiraz çok zordur.",
  ],
  faqs: [
    {
      question: "Arabuluculuk zorunlu mu?",
      answer: "İş, kira, ticari alacak ve tüketici mahkemesinin görev alanındaki uyuşmazlıklarda dava şartıdır.",
    },
  ],
  legalBasis: [
    { label: "6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu, m.18/A" },
    { label: "7036 sayılı İş Mahkemeleri Kanunu, m.3" },
  ],
  whenToGetHelp: "Tutarlar yüksekse görüşmeye bir avukatla katılmanız menfaatinize olur.",
  sources: [
    { label: "Adalet Bakanlığı Arabuluculuk Daire Başkanlığı", href: "https://adb.adalet.gov.tr/" },
    { label: "6325 sayılı Kanun (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6325.pdf" },
  ],
  lastVerified: "2026-12-11",
  related: ["isten-cikarilinca-ne-yapilir", "kiraci-tahliyesi", "depozito-iadesi"],
};
