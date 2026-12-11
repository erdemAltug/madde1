"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Building2,
  Check,
  ExternalLink,
  Globe,
  Landmark,
  Package,
  Phone,
  CalendarCheck,
  Stamp,
  type LucideIcon,
} from "lucide-react";
import { captureEvent } from "@/lib/analytics/capture";
import { FEES, feeTotal, formatTL } from "@/lib/processes/fees";
import { matches, selectFees, type Channel, type Process } from "@/lib/processes/types";
import { cn } from "@/lib/utils";

const CHANNEL: Record<Channel, { icon: LucideIcon; label: string }> = {
  "e-devlet": { icon: Globe, label: "e-Devlet" },
  randevu: { icon: CalendarCheck, label: "Randevu" },
  sahsen: { icon: Building2, label: "Şahsen" },
  banka: { icon: Landmark, label: "Banka / online ödeme" },
  noter: { icon: Stamp, label: "Noter" },
  online: { icon: Globe, label: "Online" },
  kargo: { icon: Package, label: "Kargo" },
  telefon: { icon: Phone, label: "Telefon" },
};

function storageKey(slug: string) {
  return `surec:${slug}`;
}

type Saved = { answers: Record<string, string>; done: string[] };

function load(slug: string): Saved {
  try {
    const raw = localStorage.getItem(storageKey(slug));
    if (raw) return JSON.parse(raw) as Saved;
  } catch {
    /* gizli sekme vb. */
  }
  return { answers: {}, done: [] };
}

export function ProcessGuide({ process: p }: { process: Process }) {
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [done, setDone] = React.useState<string[]>([]);
  const hydrated = React.useRef(false);

  React.useEffect(() => {
    const s = load(p.slug);
    setAnswers(s.answers);
    setDone(s.done);
    hydrated.current = true;
    captureEvent("Process_Opened", { process: p.slug, category: p.category });
  }, [p.slug, p.category]);

  React.useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(storageKey(p.slug), JSON.stringify({ answers, done }));
    } catch {
      /* yok say */
    }
  }, [answers, done, p.slug]);

  const allAnswered = p.questions.every((q) => answers[q.id]);
  const docs = p.documents.filter((d) => matches(d.when, answers));
  const steps = p.steps.filter((s) => matches(s.when, answers));
  const feeIds = selectFees(p, answers);
  const progress = docs.length ? Math.round((docs.filter((d) => done.includes(d.id)).length / docs.length) * 100) : 0;

  const answer = (qid: string, value: string) => {
    setAnswers((a) => {
      const next = { ...a, [qid]: value };
      if (p.questions.every((q) => next[q.id]) && !p.questions.every((q) => a[q.id])) {
        captureEvent("Process_Wizard_Completed", { process: p.slug });
      }
      return next;
    });
  };

  const toggle = (id: string) => {
    setDone((d) => {
      const next = d.includes(id) ? d.filter((x) => x !== id) : [...d, id];
      captureEvent("Process_Checklist_Toggled", { process: p.slug, item: id, checked: !d.includes(id) });
      return next;
    });
  };

  return (
    <div className="space-y-8">
      {/* Sihirbaz */}
      <section aria-labelledby="durumunuz" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 id="durumunuz" className="text-lg font-bold text-slate-900">
          Durumunuza göre hazırlayalım
        </h2>
        <p className="mt-1 text-sm text-slate-600">Cevaplarınıza göre belge listesi, adımlar ve ücret size özel hesaplanır.</p>
        <div className="mt-5 space-y-5">
          {p.questions.map((q) => (
            <fieldset key={q.id}>
              <legend className="text-sm font-semibold text-slate-800">{q.label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.options.map((o) => {
                  const on = answers[q.id] === o.value;
                  return (
                    <button
                      key={o.value}
                      type="button"
                      aria-pressed={on}
                      onClick={() => answer(q.id, o.value)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                        on
                          ? "border-[#005BEA] bg-[#005BEA] text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-slate-400",
                      )}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        {allAnswered && feeIds.length ? (
          <div className="mt-6 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-900">Ödeyeceğiniz tutar</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {feeIds.map((id) => (
                <li key={id} className="flex justify-between gap-4">
                  <span>{FEES[id]?.label}</span>
                  <span className="tabular-nums">{formatTL(FEES[id]?.amount ?? 0)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
              <span>Toplam</span>
              <span className="tabular-nums">{formatTL(feeTotal(feeIds))}</span>
            </p>
          </div>
        ) : null}
      </section>

      {/* Belgeler */}
      <section aria-labelledby="belgeler">
        <div className="flex items-end justify-between gap-4">
          <h2 id="belgeler" className="text-2xl font-bold tracking-tight text-slate-900">
            Gerekli belgeler
          </h2>
          <span className="text-sm font-medium text-slate-500 tabular-nums">%{progress} hazır</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <ul className="mt-4 space-y-2">
          {docs.map((d) => {
            const on = done.includes(d.id);
            return (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => toggle(d.id)}
                  aria-pressed={on}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition",
                    on ? "border-emerald-200 bg-emerald-50/60" : "border-slate-200 bg-white hover:border-slate-300",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                      on ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300",
                    )}
                    aria-hidden
                  >
                    {on ? <Check className="h-3.5 w-3.5" /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-[15px] font-medium", on ? "text-slate-500 line-through" : "text-slate-900")}>
                      {d.label}
                      {d.eDevlet ? (
                        <span className="ml-2 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 no-underline">
                          e-Devlet&apos;ten alınır
                        </span>
                      ) : null}
                    </span>
                    {d.detail ? <span className="mt-0.5 block text-sm text-slate-600">{d.detail}</span> : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Adımlar */}
      <section aria-labelledby="adimlar">
        <h2 id="adimlar" className="text-2xl font-bold tracking-tight text-slate-900">
          Adım adım
        </h2>
        <ol className="mt-4 space-y-0">
          {steps.map((s, i) => {
            const ch = s.channel ? CHANNEL[s.channel] : null;
            return (
              <li key={s.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-3 pb-6 last:pb-0">
                {i < steps.length - 1 ? (
                  <span aria-hidden className="absolute left-[1.06rem] top-9 h-[calc(100%-2.25rem)] w-px bg-slate-200" />
                ) : null}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <p className="text-base font-semibold text-slate-900">{s.title}</p>
                  <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">
                    {ch ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5">
                        <ch.icon className="h-3 w-3" aria-hidden />
                        {ch.label}
                      </span>
                    ) : null}
                    {s.duration ? <span className="rounded-full bg-slate-100 px-2 py-0.5">{s.duration}</span> : null}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.detail}</p>
                  {s.link ? (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#005BEA] hover:underline"
                    >
                      {s.link.label}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Takip */}
      <section className="flex flex-col gap-4 rounded-2xl bg-[#0B1B3A] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" aria-hidden />
          <div>
            <p className="font-semibold">Bu süreci takibe alın</p>
            <p className="mt-1 text-sm text-slate-300">
              İlerlemeniz bu cihazda saklanıyor. Hesabınıza kaydedin; randevu ve teslim tarihlerini size hatırlatalım.
            </p>
          </div>
        </div>
        <Link
          href={`/giris?kayit=1&next=${encodeURIComponent(`/surec/${p.slug}`)}`}
          onClick={() => captureEvent("Process_Track_Click", { process: p.slug })}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
        >
          Takibe al
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
