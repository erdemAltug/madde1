import type { Process } from "../types";

export const ikinciElArac: Process = {
  slug: "ikinci-el-arac-alim-satim",
  category: "arac",
  status: "yayinda",
  title: "İkinci el araç alım-satımı",
  h1: "İkinci el araç nasıl alınır/satılır? Noter, kontroller ve tuzaklar",
  metaTitle: "İkinci el araç alım satım 2026: noter işlemi, ekspertiz, borç sorgulama",
  metaDescription:
    "İkinci el araç alırken hasar kaydı, rehin/haciz ve vergi borcu sorgulama, ekspertiz, güvenli ödeme ve noterde satış adımları.",
  keywords: ["ikinci el araç alırken dikkat", "noter araç satış", "araç haciz sorgulama", "araç hasar kaydı sorgulama"],
  quick: {
    answer:
      "Aracın hasar, rehin ve haciz kayıtlarını sorgulayın, ekspertiz yaptırın, ödemeyi güvenli yapın ve satışı noterde tamamlayın. Noter satışı olmadan mülkiyet geçmez.",
    duration: "Noterde genelde aynı gün",
    where: "Noter (veya e-Devlet randevulu satış)",
    cost: "Noter satış ücreti ve trafik sigortası",
  },
  questions: [
    {
      id: "rol",
      label: "Siz alıcı mısınız, satıcı mı?",
      options: [
        { value: "alici", label: "Alıcıyım" },
        { value: "satici", label: "Satıcıyım" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Tarafların kimlikleri" },
    { id: "ruhsat", label: "Araç tescil belgesi (ruhsat)", when: [{ q: "rol", in: ["satici"] }] },
    {
      id: "sigorta",
      label: "Alıcı adına zorunlu trafik sigortası",
      detail: "Noter satıştan önce poliçeyi kontrol eder.",
      when: [{ q: "rol", in: ["alici"] }],
    },
    { id: "muayene", label: "Geçerli araç muayenesi" },
  ],
  steps: [
    {
      title: "Kayıtları sorgulayın",
      detail:
        "e-Devlet'ten aracın rehin/haciz durumunu ve vergi borcunu (MTV), SBM/hasar sorgulamasından kaza geçmişini kontrol edin.",
      channel: "e-devlet",
      when: [{ q: "rol", in: ["alici"] }],
    },
    {
      title: "Ekspertiz yaptırın",
      detail: "Bağımsız bir ekspertize götürün; raporu saklayın.",
      when: [{ q: "rol", in: ["alici"] }],
    },
    {
      title: "Borçları kapatın",
      detail: "MTV ve trafik cezası borçları ödenmeden noter satışı yapılamaz.",
      when: [{ q: "rol", in: ["satici"] }],
    },
    {
      title: "Noterde satış",
      detail: "Taraflar notere gider, satış sözleşmesi düzenlenir ve tescil alıcı adına anında yapılır.",
      channel: "noter",
    },
    {
      title: "Güvenli ödeme",
      detail: "Bedeli noterde, banka havalesiyle veya güvenli ödeme sistemiyle aynı anda ödeyin. Elden nakit ve kapora dolandırıcılığına dikkat edin.",
      channel: "banka",
    },
  ],
  feeRules: [],
  mistakes: [
    "Noter satışı yapmadan 'vekâletle' araç almak.",
    "Hasar ve haciz kaydı sorgulamadan kapora vermek.",
    "Satıştan sonra eski poliçeyi iptal etmemek (satıcı).",
  ],
  faqs: [
    {
      question: "Araç satışında noter şart mı?",
      answer: "Evet. Tescilli araçların satışı noterde yapılmalıdır; aksi halde mülkiyet geçmez.",
    },
  ],
  legalBasis: [{ label: "2918 sayılı Karayolları Trafik Kanunu, m.20 (noter satışı)" }],
  whenToGetHelp: "Aldığınız araçta gizli ayıp (kilometre düşürme, ağır hasar) çıktıysa ayıplı mal hükümleri için bir avukata danışın.",
  sources: [
    { label: "Karayolları Trafik Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.2918.pdf" },
    { label: "e-Devlet", href: "https://www.turkiye.gov.tr/" },
  ],
  lastVerified: "2026-12-11",
  related: ["trafik-cezasina-itiraz", "ehliyet-yenileme"],
};
