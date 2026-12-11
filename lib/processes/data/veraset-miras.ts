import type { Process } from "../types";

const TMK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf";

export const verasetMiras: Process = {
  slug: "veraset-ilami-ve-miras",
  category: "aile-miras",
  status: "yayinda",
  title: "Veraset ilamı ve miras işlemleri",
  h1: "Bir yakınınızı kaybettiniz: veraset ilamı ve miras adımları",
  metaTitle: "Veraset ilamı nasıl alınır? Miras reddi süresi, intikal ve vergi (2026)",
  metaDescription:
    "Vefat sonrası mirasçılık belgesi (veraset ilamı) noterden veya sulh hukuk mahkemesinden nasıl alınır, mirası reddetmek için 3 aylık süre, veraset beyannamesi ve tapu intikali.",
  keywords: ["veraset ilamı nasıl alınır", "mirasçılık belgesi", "mirasın reddi süresi", "veraset ve intikal vergisi beyannamesi"],
  quick: {
    answer:
      "Herhangi bir notere veya sulh hukuk mahkemesine kimliğinizle gidip mirasçılık belgesi alın. Borç varsa mirası ölümü öğrendiğiniz tarihten itibaren 3 ay içinde reddedebilirsiniz.",
    duration: "Noterde genelde aynı gün",
    where: "Noter veya sulh hukuk mahkemesi",
    cost: "Noter ücreti tarifeye göre",
  },
  questions: [
    {
      id: "borc",
      label: "Vefat edenin borcu olabilir mi?",
      options: [
        { value: "hayir", label: "Hayır / sanmıyorum" },
        { value: "evet", label: "Evet, borçları olabilir" },
      ],
    },
    {
      id: "mal",
      label: "Miras kalan neler var?",
      options: [
        { value: "tasinmaz", label: "Ev, arsa (tapulu mal)" },
        { value: "banka", label: "Yalnızca banka hesabı / araç" },
      ],
    },
    {
      id: "yabanci",
      label: "Mirasçılar arasında yabancı uyruklu biri var mı?",
      options: [
        { value: "hayir", label: "Hayır" },
        { value: "evet", label: "Evet" },
      ],
    },
  ],
  documents: [
    { id: "kimlik", label: "Başvuranın kimlik belgesi" },
    { id: "olum", label: "Vefat edenin T.C. kimlik numarası", detail: "Ölüm kaydı nüfusa işlenmiş olmalı; noter sistemden görür." },
    { id: "nufus", label: "Vefat edenin nüfus kayıt örneği", eDevlet: true, detail: "Noter genelde sistemden alır; mahkemede istenebilir." },
    {
      id: "vasiyet",
      label: "Varsa vasiyetname",
      detail: "Vasiyetname sulh hukuk mahkemesinde açılmalıdır.",
    },
  ],
  steps: [
    {
      title: "Mirasçılık belgesi alın",
      detail:
        "Türkiye'deki herhangi bir notere başvurun. Mirasçılar arasında yabancı uyruklu varsa veya noter belge veremiyorsa sulh hukuk mahkemesine başvurulur.",
      channel: "noter",
    },
    {
      title: "Borç varsa: 3 ay içinde mirası reddedin",
      detail:
        "Ölümü öğrendiğiniz tarihten itibaren 3 ay içinde sulh hukuk mahkemesine yazılı veya sözlü başvuruyla mirası reddedebilirsiniz. Bu süre geçerse miras kabul edilmiş sayılır ve borçlardan sorumlu olabilirsiniz.",
      channel: "sahsen",
      when: [{ q: "borc", in: ["evet"] }],
    },
    {
      title: "Veraset ve intikal vergisi beyannamesi",
      detail:
        "Ölüm Türkiye'de gerçekleştiyse ölüm tarihinden itibaren 4 ay içinde vergi dairesine (Hazır Beyan / GİB) beyanname verilir. Belirli istisna tutarlarının altında kalan miras için vergi çıkmayabilir.",
      channel: "online",
      link: { label: "GİB Hazır Beyan", href: "https://hazirbeyan.gib.gov.tr/" },
    },
    {
      title: "Banka hesapları ve araç",
      detail: "Mirasçılık belgesi ve vergi dairesinden alınan ilişik kesme yazısıyla bankadan para çekilir; araç noterde mirasçılara devredilir.",
      when: [{ q: "mal", in: ["banka"] }],
    },
    {
      title: "Tapuda intikal",
      detail:
        "Mirasçılık belgesi ve vergi ilişiği yazısıyla Web Tapu'dan intikal başvurusu yapılır; taşınmaz mirasçılar adına paylı olarak tescil edilir.",
      channel: "online",
      link: { label: "Web Tapu", href: "https://www.tkgm.gov.tr/e-hizmetler/sik-kullanilanlar/web-tapu" },
      when: [{ q: "mal", in: ["tasinmaz"] }],
    },
  ],
  feeRules: [],
  mistakes: [
    "Borçlu bir mirasta 3 aylık red süresini kaçırmak.",
    "Mirası reddetmeden önce terekeden para çekmek veya mal satmak: bu, mirası kabul sayılabilir.",
    "Veraset beyannamesini süresinde vermemek: gecikme cezası çıkar.",
  ],
  faqs: [
    {
      question: "Veraset ilamını kimler alabilir?",
      answer: "Mirasçıların her biri tek başına başvurabilir; diğer mirasçıların gelmesine gerek yoktur.",
    },
    {
      question: "Mirası reddetmek için süre ne kadar?",
      answer: "Yasal mirasçılar için ölümü öğrendikleri tarihten itibaren 3 aydır (TMK m.606).",
    },
  ],
  legalBasis: [
    { label: "4721 sayılı Türk Medeni Kanunu, m.598 (mirasçılık belgesi)" },
    { label: "TMK m.605–606 (mirasın reddi)" },
  ],
  whenToGetHelp: "Mirasçılar arasında anlaşmazlık, vasiyetname, şirket hissesi veya yüklü borç varsa bir avukata danışın.",
  sources: [
    { label: "Türk Medeni Kanunu (mevzuat.gov.tr)", href: TMK },
    { label: "GİB Hazır Beyan Sistemi", href: "https://hazirbeyan.gib.gov.tr/" },
  ],
  lastVerified: "2026-12-11",
  related: ["tapu-devri", "anlasmali-bosanma"],
};
