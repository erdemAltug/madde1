import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Clock, ExternalLink, MapPin, ShieldCheck, Wallet } from "lucide-react";
import { SiteNavbar } from "@/components/landing/site-navbar";
import { SiteFooter } from "@/components/landing/site-footer";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { FaqSection } from "@/components/seo/faq-section";
import { ProcessGuide } from "@/components/process/process-guide";
import { CATEGORY_LABEL, PROCESSES, getProcess, processPath } from "@/lib/processes";
import { FEES, NEXT_YEAR_NOTE, feeTotal, formatTL } from "@/lib/processes/fees";
import { feeRange } from "@/lib/processes/types";
import { buildHowToJsonLd } from "@/lib/seo/faq-schema";
import { defaultOgAlt, openGraphArticleImages, twitterSummaryLargeImage } from "@/lib/seo/og";
import { absoluteUrl, SITE_NAME } from "@/lib/seo/site";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return PROCESSES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProcess(params.slug);
  if (!p) return {};
  const url = absoluteUrl(processPath(p.slug));
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${p.metaTitle} | ${SITE_NAME}`,
      description: p.metaDescription,
      url,
      type: "article",
      locale: "tr_TR",
      images: openGraphArticleImages(defaultOgAlt(p.metaTitle)),
    },
    twitter: twitterSummaryLargeImage(p.metaTitle, p.metaDescription),
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

export default function ProcessPage({ params }: Props) {
  const p = getProcess(params.slug);
  if (!p) notFound();

  const [min, max] = feeRange(p, feeTotal);
  const cost = p.quick.cost ?? (min === max ? formatTL(min) : `${formatTL(min)} – ${formatTL(max)}`);
  const feeIds = p.feeRules.flatMap((r) => r.fees);
  const feeYear = feeIds.length ? Math.max(...feeIds.map((id) => FEES[id]?.year ?? 0)) : null;
  const related = p.related.map(getProcess).filter(Boolean);

  const howTo = buildHowToJsonLd({
    name: p.h1,
    description: p.metaDescription,
    url: absoluteUrl(processPath(p.slug)),
    steps: p.steps.map((s) => `${s.title}: ${s.detail}`),
  });

  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <SiteNavbar />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs
          items={[
            { name: "Süreçler", href: "/surecler" },
            { name: p.title, href: processPath(p.slug) },
          ]}
        />

        <header className="mt-4">
          <p className="text-sm font-semibold text-[#005BEA]">{CATEGORY_LABEL[p.category]}</p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{p.h1}</h1>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden />
            Resmi kaynaklarla kontrol edildi: {formatDate(p.lastVerified)}
          </p>
        </header>

        {/* Hızlı cevap */}
        <section aria-label="Kısa cevap" className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[17px] leading-relaxed text-slate-800">{p.quick.answer}</p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Wallet className="h-3.5 w-3.5" aria-hidden /> {feeYear ? `Ücret (${feeYear})` : "Ücret / tutar"}
              </dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">{cost}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden /> Süre
              </dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">{p.quick.duration}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden /> Nereye
              </dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">{p.quick.where}</dd>
            </div>
          </dl>
          {feeYear ? <p className="mt-3 text-xs text-slate-500">{NEXT_YEAR_NOTE}</p> : null}
          {p.tool ? (
            <Link
              href={p.tool.href}
              className="mt-4 inline-flex items-center gap-1 rounded-lg bg-[#005BEA] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004CC4]"
            >
              {p.tool.label} →
            </Link>
          ) : null}
        </section>

        <div className="mt-8">
          <ProcessGuide process={p} />
        </div>

        {/* Sık hatalar */}
        <section aria-labelledby="hatalar" className="mt-12">
          <h2 id="hatalar" className="text-2xl font-bold tracking-tight text-slate-900">
            Sık yapılan hatalar
          </h2>
          <ul className="mt-4 space-y-2">
            {p.mistakes.map((m) => (
              <li key={m} className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-[15px] text-slate-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden />
                {m}
              </li>
            ))}
          </ul>
        </section>

        <FaqSection faqs={p.faqs} />

        {p.whenToGetHelp ? (
          <p className="mt-10 rounded-xl bg-slate-100 p-4 text-sm leading-relaxed text-slate-700">
            <strong className="text-slate-900">Ne zaman destek almalı? </strong>
            {p.whenToGetHelp}
          </p>
        ) : null}

        <section aria-labelledby="kaynaklar" className="mt-10">
          <h2 id="kaynaklar" className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Kaynaklar
          </h2>
          <ul className="mt-3 space-y-1.5">
            {p.sources.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-slate-700 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-700"
                >
                  {s.label}
                  <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {related.length ? (
          <section aria-labelledby="ilgili" className="mt-10">
            <h2 id="ilgili" className="text-lg font-bold text-slate-900">
              İlgili süreçler
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r!.slug}>
                  <Link
                    href={processPath(r!.slug)}
                    className="block rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 hover:border-slate-300"
                  >
                    {r!.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}
