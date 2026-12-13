"use client";

import * as React from "react";
import Link from "next/link";
import { BellRing, CalendarClock, Check } from "lucide-react";
import { AuthModal } from "@/components/auth/AuthModal";
import { useAuthSession } from "@/hooks/use-auth-session";
import { addEvents, stashPendingEvents, type NewLegalEvent } from "@/lib/assistant/events";
import { captureEvent } from "@/lib/analytics/capture";
import { PROCESS_DEADLINES, addToIso } from "@/lib/processes/deadlines";
import { cn } from "@/lib/utils";

function trDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

function todayIso(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
}

/**
 * Süreç sayfasındaki hatırlatıcı. Yasal süresi olan süreçlerde başlangıç tarihinden son günü hesaplar;
 * her süreçte kullanıcı kendi randevu / teslim tarihini de ekleyebilir. Misafirde seçimler saklanır,
 * kayıt olunca PendingEventsSync takvime ekler; cron 30, 7, 1 gün kala ve günün kendisinde e-posta atar.
 */
export function ProcessReminders({ slug, title }: { slug: string; title: string }) {
  const deadlines = PROCESS_DEADLINES[slug] ?? [];
  const { isLoggedIn } = useAuthSession();
  const [anchors, setAnchors] = React.useState<Record<string, string>>({});
  const [ownDate, setOwnDate] = React.useState("");
  const [state, setState] = React.useState<"idle" | "saving" | "saved" | "error">("idle");
  const [authOpen, setAuthOpen] = React.useState(false);
  const today = todayIso();

  const events: NewLegalEvent[] = [];
  for (const d of deadlines) {
    const a = anchors[d.id];
    if (!a) continue;
    const due = addToIso(a, d);
    if (due < today) continue;
    events.push({ title: d.title, kind: "deadline", due_date: due, notes: d.note });
  }
  if (ownDate && ownDate >= today) {
    events.push({ title: `${title}: randevu / son tarih`, kind: "deadline", due_date: ownDate, notes: null });
  }

  const submit = async () => {
    if (!events.length) return;
    captureEvent("Process_Reminder_Requested", { process: slug, count: events.length, logged_in: isLoggedIn });
    if (!isLoggedIn) {
      stashPendingEvents(events);
      setAuthOpen(true);
      return;
    }
    setState("saving");
    const saved = await addEvents(events);
    setState(saved ? "saved" : "error");
    if (saved) captureEvent("reminders_saved", { count: saved.length, surface: `process_${slug}` });
  };

  const input =
    "h-11 w-full rounded-xl border border-white/15 bg-white/10 px-3 text-sm text-white [color-scheme:dark] focus:border-sky-300 focus:outline-none";

  return (
    <section id="hatirlatma" className="scroll-mt-24 rounded-2xl bg-[#0B1B3A] p-6 text-white">
      <div className="flex gap-3">
        <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" aria-hidden />
        <div>
          <h2 className="text-lg font-semibold">
            {deadlines.length ? "Süreyi kaçırmayın, size hatırlatalım" : "Randevunuzu size hatırlatalım"}
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Tarihi girin; son güne 30, 7 ve 1 gün kala ve son gün e-postayla haber verelim.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {deadlines.map((d) => {
          const a = anchors[d.id];
          const due = a ? addToIso(a, d) : null;
          const late = due ? due < today : false;
          return (
            <div key={d.id} className="rounded-xl bg-white/5 p-4">
              <p className="font-medium">{d.title}</p>
              <label className="mt-3 block text-xs text-slate-300">
                {d.anchorLabel}
                <input
                  type="date"
                  max={today}
                  value={a ?? ""}
                  onChange={(e) => setAnchors((s) => ({ ...s, [d.id]: e.target.value }))}
                  className={cn(input, "mt-1 sm:max-w-xs")}
                />
              </label>
              {due ? (
                <p className={cn("mt-2 text-sm", late ? "text-amber-300" : "text-emerald-300")}>
                  {late
                    ? `Son gün ${trDate(due)} idi; süre geçmiş görünüyor. Bir avukata danışmanızı öneririz.`
                    : `Son gün: ${trDate(due)}`}
                </p>
              ) : null}
            </div>
          );
        })}

        <label className="block text-xs text-slate-300">
          {deadlines.length ? "Ayrıca kendi randevu / teslim tarihiniz (isteğe bağlı)" : "Randevu veya son başvuru tarihiniz"}
          <input
            type="date"
            min={today}
            value={ownDate}
            onChange={(e) => setOwnDate(e.target.value)}
            className={cn(input, "mt-1 sm:max-w-xs")}
          />
        </label>
      </div>

      <div className="mt-5">
        {state === "saved" ? (
          <Link
            href="/panel#takvim"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-white hover:bg-emerald-600"
          >
            <Check className="h-4 w-4" aria-hidden />
            Takvime eklendi · Panele git
          </Link>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={!events.length || state === "saving"}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CalendarClock className="h-4 w-4" aria-hidden />
            {state === "saving"
              ? "Kaydediliyor…"
              : isLoggedIn
                ? "Hatırlatmaları kur"
                : "Kayıt ol, hatırlatmaları al"}
          </button>
        )}
        {!events.length && state !== "saved" ? (
          <p className="mt-2 text-xs text-slate-400">Hatırlatma kurmak için yukarıdan bir tarih seçin.</p>
        ) : null}
        {state === "error" ? (
          <p className="mt-2 text-sm text-red-300" role="alert">Kaydedilemedi. Biraz sonra tekrar deneyin.</p>
        ) : null}
      </div>

      <AuthModal open={authOpen} onOpenChange={setAuthOpen} context="reminders" next="/panel#takvim" />
    </section>
  );
}
