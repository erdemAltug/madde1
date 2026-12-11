import type { Process } from "../types";

const IIK = "https://www.mevzuat.gov.tr/mevzuatmetin/1.3.2004.pdf";

export const icraItirazi: Process = {
  slug: "icra-takibine-itiraz",
  category: "borc-icra",
  status: "yayinda",
  title: "Ödeme emrine (icra takibine) itiraz",
  h1: "Ödeme emri geldi: icra takibine nasıl itiraz edilir? (7 gün)",
  metaTitle: "Ödeme emrine itiraz 2026: 7 gün süre, itiraz dilekçesi, sonrası",
  metaDescription:
    "Size ödeme emri geldiyse 7 gün içinde icra dairesine itiraz edebilirsiniz. Borca, imzaya veya faize itiraz, dilekçe, UYAP ve itirazdan sonra ne olur.",
  keywords: ["ödeme emrine itiraz", "icra takibine itiraz", "icra itiraz süresi", "ödeme emri geldi ne yapmalıyım"],
  quick: {
    answer:
      "İlamsız takipte ödeme emrinin tebliğinden itibaren 7 gün içinde, takibi yapan icra dairesine (veya herhangi bir icra dairesine) yazılı ya da sözlü itiraz edin. İtiraz takibi durdurur.",
    duration: "Süre: tebliğden itibaren 7 gün",
    where: "İcra dairesi veya e-Devlet/UYAP",
    cost: "İtiraz için harç alınmaz",
  },
  questions: [
    {
      id: "borc",
      label: "Borç hakkında ne düşünüyorsunuz?",
      options: [
        { value: "yok", label: "Böyle bir borcum yok" },
        { value: "kismi", label: "Bir kısmı doğru, tutar fazla" },
        { value: "var", label: "Borç doğru, ödeyemiyorum" },
      ],
    },
    {
      id: "tur",
      label: "Takibin dayanağı ne?",
      options: [
        { value: "ilamsiz", label: "Fatura, sözleşme vb. (ilamsız)" },
        { value: "kambiyo", label: "Senet veya çek" },
        { value: "ilamli", label: "Mahkeme kararı (ilamlı)" },
      ],
    },
  ],
  documents: [
    { id: "odeme-emri", label: "Ödeme emri ve tebliğ tarihi", detail: "Süre tebliğ tarihinden başlar; e-Tebligat'ta okunmasa bile 5. gün tebliğ sayılır." },
    { id: "kimlik", label: "Kimlik belgesi" },
    {
      id: "deliller",
      label: "Ödeme dekontları, sözleşme, yazışmalar",
      when: [{ q: "borc", in: ["yok", "kismi"] }],
    },
  ],
  steps: [
    {
      title: "Tebliğ tarihini ve takip türünü belirleyin",
      detail: "Ödeme emrinde takip türü ve dosya numarası yazar. e-Devlet'te 'İcra Dosyası Sorgulama' ile dosyayı görebilirsiniz.",
      channel: "e-devlet",
      link: { label: "turkiye.gov.tr", href: "https://www.turkiye.gov.tr/" },
    },
    {
      title: "7 gün içinde itiraz edin",
      detail:
        "İcra dairesine dilekçeyle veya sözlü beyanla itiraz edin. 'Borca ve tüm ferilerine itiraz ediyorum' demeniz yeterli olabilir; kısmi itirazda kabul ettiğiniz tutarı açıkça yazın.",
      channel: "sahsen",
      when: [{ q: "tur", in: ["ilamsiz"] }],
    },
    {
      title: "Senet/çekte 5 gün içinde mahkemeye",
      detail:
        "Kambiyo senedine dayalı takipte borca veya imzaya itiraz 5 gün içinde icra mahkemesine yapılır ve kendiliğinden takibi durdurmaz.",
      when: [{ q: "tur", in: ["kambiyo"] }],
    },
    {
      title: "İlamlı takipte",
      detail: "Mahkeme kararına dayalı takipte borcun ödendiği veya zamanaşımı gibi sınırlı sebeplerle icra mahkemesine başvurulabilir.",
      when: [{ q: "tur", in: ["ilamli"] }],
    },
    {
      title: "Borç doğruysa: ödeme veya taahhüt",
      detail: "İcra dairesinde taksitli ödeme taahhüdü verebilirsiniz. Taahhüdü ihlal etmek cezai sonuç doğurabilir; ödeyebileceğiniz tutarı yazın.",
      when: [{ q: "borc", in: ["var"] }],
    },
    {
      title: "İtirazdan sonra",
      detail: "Alacaklı takibe devam etmek için itirazın kaldırılması veya itirazın iptali davası açmalıdır. Size gelen tebligatları takip edin.",
    },
  ],
  feeRules: [],
  mistakes: [
    "7 günü kaçırmak: takip kesinleşir ve haciz yolu açılır.",
    "Gerçekte olan borca haksız itiraz etmek: itirazın iptalinde %20'den az olmamak üzere icra inkâr tazminatına mahkûm olabilirsiniz.",
    "Senetli takipte icra dairesine itiraz etmek: yanlış yer, süre kaçar.",
  ],
  faqs: [
    {
      question: "Ödeme emrine itiraz süresi kaç gün?",
      answer: "Genel haciz yoluyla ilamsız takipte tebliğden itibaren 7 gün; kambiyo senetlerine dayalı takipte 5 gün.",
    },
    {
      question: "İtiraz için avukat gerekir mi?",
      answer: "Hayır, itirazı kendiniz yapabilirsiniz. Ancak sonraki dava aşamaları için destek almanız faydalı olabilir.",
    },
  ],
  legalBasis: [
    { label: "2004 sayılı İcra ve İflas Kanunu, m.62 (itiraz)" },
    { label: "İİK m.168–170 (kambiyo senetleri)" },
  ],
  whenToGetHelp: "Senet/çekte imza size ait değilse ya da tutar yüksekse hemen bir avukata danışın; süreler çok kısadır.",
  sources: [{ label: "2004 sayılı İcra ve İflas Kanunu (mevzuat.gov.tr)", href: IIK }],
  lastVerified: "2026-12-11",
  related: ["isten-cikarilinca-ne-yapilir", "tuketici-hakem-heyeti-basvurusu"],
};
