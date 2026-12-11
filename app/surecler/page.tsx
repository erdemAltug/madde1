import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteNavbar } from "@/components/landing/site-navbar";
import { SiteFooter } from "@/components/landing/site-footer";
import { CATEGORY_LABEL, PROCESSES, processPath } from "@/lib/processes";
import type { ProcessCategory } from "@/lib/processes/types";
import { absoluteUrl } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Resmi işlemler ve hukuki süreçler: adım adım rehber",
  description:
    "Pasaporttan tapu devrine, işten çıkarılmadan mirasa: her süreç için güncel ücretler, size özel belge listesi ve adım adım yol haritası.",
  alternates: { canonical: absoluteUrl("/surecler") },
};

export default function SureclerPage() {
  const byCat = new Map<ProcessCategory, typeof PROCESSES>();
  for (const p of PROCESSES) byCat.set(p.category, [...(byCat.get(p.category) ?? []), p]);

  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      <SiteNavbar />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Ne yapmanız gerekiyor?
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">
          Her süreç için güncel ücret, size özel belge listesi ve adım adım yol haritası. Resmi kaynaklarla kontrol edilir.
        </p>

        <div className="mt-10 space-y-10">
          {[...byCat.entries()].map(([cat, list]) => (
            <section key={cat} aria-labelledby={`k-${cat}`}>
              <h2 id={`k-${cat}`} className="text-sm font-bold uppercase tracking-wide text-slate-500">
                {CATEGORY_LABEL[cat]}
              </h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={processPath(p.slug)}
                      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
                    >
                      <span className="font-semibold text-slate-900">{p.title}</span>
                      <span className="mt-1 line-clamp-2 text-sm text-slate-600">{p.quick.answer}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#005BEA]">
                        Başla
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
