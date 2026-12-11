import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCESSES, processPath } from "@/lib/processes";

export function LandingProcesses() {
  return (
    <section aria-labelledby="surecler-baslik" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="surecler-baslik" className="text-3xl font-bold tracking-tight text-slate-900">Ne yapmanız gerekiyor?</h2>
          <p className="mt-2 text-slate-600">Güncel ücret, size özel belge listesi ve adım adım yol haritası.</p>
        </div>
        <Link href="/surecler" className="inline-flex items-center gap-1 text-sm font-semibold text-[#005BEA] hover:underline">
          Tüm süreçler <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESSES.slice(0, 8).map((p) => (
          <li key={p.slug}>
            <Link href={processPath(p.slug)} className="block h-full rounded-2xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 transition hover:border-slate-300 hover:shadow-sm">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
