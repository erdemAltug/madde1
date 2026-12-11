import type { Process } from "../types";

const KTK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.2918.pdf";
const KABAHAT = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5326.pdf";

export const trafikCezasiItiraz: Process = {
  slug: "trafik-cezasina-itiraz",
  category: "arac",
  status: "yayinda",
  title: "Trafik cezasına itiraz",
  h1: "Trafik cezasına nasıl itiraz edilir? 15 gün süre ve dilekçe",
  metaTitle: "Trafik cezasına itiraz 2026: 15 gün, sulh ceza hâkimliği, dilekçe",
  metaDescription:
    "Haksız trafik cezasına tebliğden itibaren 15 gün içinde sulh ceza hâkimliğine itiraz edilir. Gerekli belgeler, e-Devlet'ten ceza sorgulama ve erken ödeme indirimi.",
  keywords: ["trafik cezasına itiraz", "trafik cezası itiraz süresi", "trafik cezası itiraz dilekçesi", "plakaya ceza itiraz"],
  quick: {
    answer:
      "Ceza size tebliğ edildiği veya tutanağı imzaladığınız tarihten itibaren 15 gün içinde, cezanın yazıldığı yerdeki sulh ceza hâkimliğine dilekçeyle itiraz edin.",
    duration: "Süre: 15 gün",
    where: "Sulh ceza hâkimliği (adliye / UYAP)",
    cost: "Başvuru harcı alınmaz",
  },
  questions: [
    {
      id: "nasil",
      label: "Ceza nasıl yazıldı?",
      options: [
        { value: "elden", label: "Polis/jandarma elden verdi" },
        { value: "plaka", label: "Plakaya (kamera / EDS) geldi" },
      ],
    },
    {
      id: "surucu",
      label: "Aracı o sırada siz mi kullanıyordunuz?",
      options: [
        { value: "evet", label: "Evet" },
        { value: "hayir", label: "Hayır, başkası kullanıyordu / araç satılmıştı" },
      ],
    },
  ],
  documents: [
    { id: "tutanak", label: "Trafik idari para cezası karar tutanağı veya tebligat" },
    { id: "kimlik", label: "Kimlik belgesi" },
    { id: "delil", label: "Delilleriniz: fotoğraf, video, araç kamera kaydı, tanık bilgileri" },
    {
      id: "satis",
      label: "Araç satıldıysa noter satış sözleşmesi veya kullanan kişinin bilgileri",
      when: [{ q: "surucu", in: ["hayir"] }],
    },
  ],
  steps: [
    {
      title: "Cezayı ve tebliğ tarihini görün",
      detail: "e-Devlet'te 'Araç ve Sürücü Trafik Cezası Sorgulama' ile cezayı ve tarihini görün. Süre tebliğden başlar.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
    },
    {
      title: "İtiraz dilekçesini yazın",
      detail: "Cezanın neden hukuka aykırı olduğunu (yanlış plaka, işaret yok, ölçüm hatası, araç başkasındaydı) kısa ve delilli anlatın.",
    },
    {
      title: "15 gün içinde sulh ceza hâkimliğine verin",
      detail: "Dilekçeyi adliyedeki ön büroya verin veya e-Devlet/UYAP üzerinden gönderin. Hâkim genelde dosya üzerinden karar verir.",
      channel: "sahsen",
    },
    {
      title: "Ödeme konusunda karar verin",
      detail:
        "Tebliğden itibaren 15 gün içinde ödenen trafik cezalarında indirim uygulanır. İtiraz ödemeyi kendiliğinden durdurmaz; itirazınız kabul edilirse ödediğiniz tutar iade edilir.",
      channel: "banka",
    },
  ],
  feeRules: [],
  mistakes: [
    "15 günlük süreyi kaçırmak: ceza kesinleşir.",
    "Delilsiz, genel ifadelerle itiraz etmek.",
    "İtiraz ettiği için cezayı indirimli ödeme fırsatını kaçırmak.",
  ],
  faqs: [
    {
      question: "Trafik cezasına itiraz süresi kaç gün?",
      answer: "Tebliğden veya tutanağın imzalanmasından itibaren 15 gündür (Kabahatler Kanunu m.27).",
    },
    {
      question: "İtiraz edersem indirim hakkım gider mi?",
      answer: "Hayır, indirimli süre içinde ödeyip yine de itiraz edebilirsiniz; itiraz kabul edilirse para iade edilir.",
    },
  ],
  legalBasis: [
    { label: "5326 sayılı Kabahatler Kanunu, m.27 (idari yaptırıma itiraz)" },
    { label: "2918 sayılı Karayolları Trafik Kanunu, m.115" },
  ],
  whenToGetHelp: "Ehliyete el koyma, alkol veya hapis gerektiren bir durum varsa bir avukata danışın.",
  sources: [
    { label: "Kabahatler Kanunu (mevzuat.gov.tr)", href: KABAHAT },
    { label: "Karayolları Trafik Kanunu (mevzuat.gov.tr)", href: KTK },
  ],
  lastVerified: "2026-12-11",
  related: ["ehliyet-yenileme"],
};
