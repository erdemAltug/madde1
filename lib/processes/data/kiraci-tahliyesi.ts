import type { Process } from "../types";

const TBK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6098.pdf";

export const kiraciTahliyesi: Process = {
  slug: "kiraci-tahliyesi",
  category: "konut",
  status: "yayinda",
  title: "Kiracı tahliyesi (ev sahibi için)",
  h1: "Kiracı nasıl çıkarılır? Yasal tahliye sebepleri ve adımlar",
  metaTitle: "Kiracı tahliyesi 2026: ihtiyaç, iki haklı ihtar, tahliye taahhüdü, arabulucu",
  metaDescription:
    "Ev sahibi kiracıyı ancak kanundaki sebeplerle çıkarabilir: kira ödenmemesi, iki haklı ihtar, tahliye taahhüdü, ihtiyaç veya 10 yıllık uzama süresi. Süreler ve arabuluculuk.",
  keywords: ["kiracı nasıl çıkarılır", "kiracı tahliyesi", "ihtiyaç nedeniyle tahliye", "tahliye taahhütnamesi"],
  quick: {
    answer:
      "Konut kiracısı yalnızca kanundaki sebeplerle çıkarılabilir. Sebebinize göre ihtar, icra takibi veya arabuluculuk sonrası tahliye davası yoluna gidin; süreleri kaçırmayın.",
    duration: "Sebebe göre birkaç ay–1 yıl",
    where: "Arabulucu, icra dairesi, sulh hukuk mahkemesi",
    cost: "Harç, arabulucu ve noter masrafları",
  },
  questions: [
    {
      id: "sebep",
      label: "Tahliye sebebiniz?",
      options: [
        { value: "odeme", label: "Kira ödenmiyor" },
        { value: "ihtiyac", label: "Evde kendim/ailem oturacak" },
        { value: "taahhut", label: "Kiracının yazılı tahliye taahhüdü var" },
        { value: "10yil", label: "Kira 10 yılı doldurdu" },
      ],
    },
  ],
  documents: [
    { id: "sozlesme", label: "Kira sözleşmesi" },
    { id: "tapu", label: "Tapu kaydı", eDevlet: true },
    {
      id: "ihtar",
      label: "Ödeme için gönderilen ihtarname(ler)",
      when: [{ q: "sebep", in: ["odeme"] }],
    },
    {
      id: "taahhutname",
      label: "Kiralananın tesliminden sonra verilmiş, tarihli yazılı tahliye taahhüdü",
      when: [{ q: "sebep", in: ["taahhut"] }],
    },
    {
      id: "ihtiyac-delil",
      label: "İhtiyacın gerçek ve samimi olduğunu gösteren belgeler",
      detail: "Örneğin mevcut konutun kira sözleşmesi, tayin, evlilik, sağlık durumu.",
      when: [{ q: "sebep", in: ["ihtiyac"] }],
    },
  ],
  steps: [
    {
      title: "Kira ödenmiyorsa: ödeme emri ve 30 gün",
      detail:
        "Kiracıya 30 gün süre veren ihtarlı ödeme emri gönderin (icra takibiyle). Süre içinde ödenmezse icra hukuk mahkemesinden veya sulh hukuktan tahliye istenebilir.",
      channel: "sahsen",
      when: [{ q: "sebep", in: ["odeme"] }],
    },
    {
      title: "İhtiyaç: sözleşme bitiminden sonra dava",
      detail:
        "Belirli süreli sözleşmenin bitiminden itibaren 1 ay içinde arabulucuya başvurun; anlaşma olmazsa dava açın. Tahliyeden sonra 3 yıl evi başkasına kiralayamazsınız.",
      when: [{ q: "sebep", in: ["ihtiyac"] }],
    },
    {
      title: "Tahliye taahhüdü: 1 ay içinde icra",
      detail: "Taahhütteki tarihten itibaren 1 ay içinde icra takibi başlatın veya dava açın; süre geçerse taahhüde dayanılamaz.",
      when: [{ q: "sebep", in: ["taahhut"] }],
    },
    {
      title: "10 yıllık uzama süresi",
      detail: "10 yıllık uzama süresinin bitiminden en az 3 ay önce bildirimde bulunarak sözleşmeyi sebep göstermeden sona erdirebilirsiniz.",
      when: [{ q: "sebep", in: ["10yil"] }],
    },
    {
      title: "Zorunlu arabuluculuk",
      detail: "Kira uyuşmazlıklarında dava açmadan önce arabulucuya başvurmak zorunludur (icra takibiyle tahliye hariç).",
    },
  ],
  feeRules: [],
  mistakes: [
    "Kiracıyı kapı kilidini değiştirerek veya elektriği kestirerek çıkarmaya çalışmak: suç oluşturabilir.",
    "Kanundaki 1 aylık ve 3 aylık süreleri kaçırmak.",
    "Sözleşmeden önce imzalatılmış (boş tarihli) tahliye taahhüdüne güvenmek: geçersizdir.",
  ],
  faqs: [
    {
      question: "Ev sahibi kiracıyı istediği zaman çıkarabilir mi?",
      answer: "Hayır. Konut kirasında ev sahibi ancak kanunda sayılan sebeplerle ve sürelere uyarak tahliye isteyebilir.",
    },
  ],
  legalBasis: [{ label: "6098 sayılı Türk Borçlar Kanunu, m.347–352" }],
  whenToGetHelp: "Tahliye süreleri kısa ve hak düşürücüdür; dava açmadan önce bir avukata danışmanız önerilir.",
  sources: [{ label: "Türk Borçlar Kanunu (mevzuat.gov.tr)", href: TBK }],
  lastVerified: "2026-12-11",
  related: ["kira-artisi", "depozito-iadesi"],
};
