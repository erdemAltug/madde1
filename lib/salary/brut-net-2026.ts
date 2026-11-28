/** 2026 brüt → net maaş hesabı (sunucu ve istemci ortak). Parametre değişirse yalnız burası değişir. */
export const MIN_GROSS_2026 = 33_030;
export const SGK_CEILING_2026 = 297_270;
export const SGK_EMPLOYEE_RATE = 0.14;
export const UNEMPLOYMENT_EMPLOYEE_RATE = 0.01;
export const STAMP_TAX_RATE = 0.00759;
export const STAMP_TAX_EXEMPTION = 250.7;

export const INCOME_TAX_EXEMPTIONS_2026 = [
  4_211.33,
  4_211.33,
  4_211.33,
  4_211.33,
  4_211.33,
  4_211.33,
  4_537.75,
  5_615.1,
  5_615.1,
  5_615.1,
  5_615.1,
  5_615.1,
] as const;

export const MONTHS = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"] as const;

export type SalaryRow = {
  month: (typeof MONTHS)[number];
  gross: number;
  sgk: number;
  unemployment: number;
  incomeTax: number;
  stampTax: number;
  net: number;
  cumulativeTaxBase: number;
  bracketRate: number;
};

export function bracketRate(base: number): number {
  if (base <= 190_000) return 0.15;
  if (base <= 400_000) return 0.2;
  if (base <= 1_500_000) return 0.27;
  if (base <= 5_300_000) return 0.35;
  return 0.4;
}

export function cumulativeIncomeTax(base: number): number {
  if (base <= 190_000) return base * 0.15;
  if (base <= 400_000) return 28_500 + (base - 190_000) * 0.2;
  if (base <= 1_500_000) return 70_500 + (base - 400_000) * 0.27;
  if (base <= 5_300_000) return 367_500 + (base - 1_500_000) * 0.35;
  return 1_697_500 + (base - 5_300_000) * 0.4;
}

export function calculateSalaryRows(gross: number): SalaryRow[] {
  let cumulativeTaxBase = 0;
  let previousCumulativeTax = 0;

  return MONTHS.map((month, index) => {
    const sgkBase = Math.min(gross, SGK_CEILING_2026);
    const sgk = sgkBase * SGK_EMPLOYEE_RATE;
    const unemployment = sgkBase * UNEMPLOYMENT_EMPLOYEE_RATE;
    const monthlyTaxBase = Math.max(0, gross - sgk - unemployment);
    cumulativeTaxBase += monthlyTaxBase;

    const cumulativeTax = cumulativeIncomeTax(cumulativeTaxBase);
    const calculatedMonthlyTax = cumulativeTax - previousCumulativeTax;
    previousCumulativeTax = cumulativeTax;

    const incomeTax = Math.max(
      0,
      calculatedMonthlyTax - INCOME_TAX_EXEMPTIONS_2026[index],
    );
    const stampTax = Math.max(0, gross * STAMP_TAX_RATE - STAMP_TAX_EXEMPTION);
    const net = gross - sgk - unemployment - incomeTax - stampTax;

    return {
      month,
      gross,
      sgk,
      unemployment,
      incomeTax,
      stampTax,
      net,
      cumulativeTaxBase,
      bracketRate: bracketRate(cumulativeTaxBase),
    };
  });
}

/** Yıllık ortalama aylık net (kümülatif vergi dilimi etkisiyle) */
export function averageMonthlyNet(gross: number): number {
  const rows = calculateSalaryRows(gross);
  return rows.reduce((t, r) => t + r.net, 0) / rows.length;
}
