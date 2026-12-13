"use client";

import * as React from "react";
import Link from "next/link";
import {
  Archive,
  Loader2,
  MessageSquarePlus,
  Scale,
  Send,
  Sparkles,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SiteNavbar } from "@/components/landing/site-navbar";
import { SiteFooter } from "@/components/landing/site-footer";
import { Button } from "@/components/ui/button";
import { StatuteChip } from "@/components/legal/statute-chip";
import { VoiceInputButton } from "@/components/asistan/voice-input-button";
import { useAuthSession } from "@/hooks/use-auth-session";
import {
  archiveAsistanThread,
  createAsistanThread,
  getAsistanAccessToken,
  listAsistanMessages,
  listAsistanThreads,
} from "@/lib/asistan/client";
import {
  ASISTAN_EXAMPLE_PROMPTS,
  type AsistanMessage,
  type AsistanSource,
  type AsistanThread,
} from "@/lib/asistan/types";
import { captureEvent } from "@/lib/analytics/capture";
import { AnalyticsEvents } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export function AsistanWorkspace({ initialQuestion }: { initialQuestion?: string } = {}) {
  const { isLoggedIn, loading: authLoading } = useAuthSession();
  const [threads, setThreads] = React.useState<AsistanThread[]>([]);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<AsistanMessage[]>([]);
  const [input, setInput] = React.useState(initialQuestion ?? "");
  const [busy, setBusy] = React.useState(false);
  const [loadingMsgs, setLoadingMsgs] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [citations, setCitations] = React.useState<string[]>([]);
  const [sources, setSources] = React.useState<AsistanSource[]>([]);
  const messagesPaneRef = React.useRef<HTMLDivElement>(null);
  const [mobileShowChat, setMobileShowChat] = React.useState(false);

  const refreshThreads = React.useCallback(async () => {
    const list = await listAsistanThreads();
    setThreads(list);
    return list;
  }, []);

  React.useEffect(() => {
    if (authLoading || !isLoggedIn) return;
    void (async () => {
      const list = await refreshThreads();
      if (list[0] && !activeId) setActiveId(list[0].id);
    })();
  }, [authLoading, isLoggedIn, refreshThreads, activeId]);

  React.useEffect(() => {
    if (!activeId || !isLoggedIn) {
      setMessages([]);
      return;
    }
    setLoadingMsgs(true);
    void listAsistanMessages(activeId).then((msgs) => {
      setMessages(msgs);
      setLoadingMsgs(false);
      setMobileShowChat(true);
    });
  }, [activeId, isLoggedIn]);

  React.useEffect(() => {
    const pane = messagesPaneRef.current;
    if (!pane) return;
    pane.scrollTop = pane.scrollHeight;
  }, [messages, busy]);

  const startNew = async () => {
    setError(null);
    const t = await createAsistanThread();
    if (!t) {
      setError("En fazla 20 aktif sohbet. Eskilerden birini arşivleyin.");
      return;
    }
    await refreshThreads();
    setActiveId(t.id);
    setMessages([]);
    setCitations([]);
    setSources([]);
    setMobileShowChat(true);
  };

  const send = async (text?: string) => {
    const raw = (text ?? input).trim();
    if (!raw || busy) return;
    setError(null);
    setBusy(true);
    setInput("");

    let threadId = activeId;
    if (!threadId) {
      const t = await createAsistanThread(raw);
      if (!t) {
        setError("Sohbet oluşturulamadı. Giriş yaptığınızdan emin olun.");
        setBusy(false);
        return;
      }
      threadId = t.id;
      setActiveId(t.id);
      await refreshThreads();
    }

    const optimistic: AsistanMessage = {
      id: `local-${Date.now()}`,
      thread_id: threadId,
      role: "user",
      content: raw,
      created_at: new Date().toISOString(),
    };
    setMessages((m) => [...m, optimistic]);

    const token = await getAsistanAccessToken();
    if (!token) {
      setError("Oturum süresi dolmuş olabilir. Yeniden giriş yapın.");
      setBusy(false);
      return;
    }

    captureEvent(AnalyticsEvents.ASISTAN_MESSAGE_SENT, { chars: raw.length });
    const sentAt = Date.now();

    try {
      const res = await fetch("/api/asistan/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ threadId, message: raw }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        text?: string;
        citations?: string[];
        sources?: AsistanSource[];
        message?: AsistanMessage;
      };

      if (!res.ok) {
        throw new Error(
          typeof data.error === "string" ? data.error : "Yanıt alınamadı",
        );
      }

      const answer = (data.text || data.message?.content || "").trim();
      if (!answer) {
        throw new Error("Boş yanıt geldi. Lütfen tekrar deneyin.");
      }

      if (Array.isArray(data.citations)) {
        setCitations(data.citations);
      }
      setSources(Array.isArray(data.sources) ? data.sources : []);
      captureEvent(AnalyticsEvents.ASISTAN_ANSWERED, {
        citations: data.citations?.length ?? 0,
        latency_ms: Date.now() - sentAt,
      });

      const assistantMsg: AsistanMessage = data.message ?? {
        id: `local-a-${Date.now()}`,
        thread_id: threadId!,
        role: "assistant",
        content: answer,
        citations: data.citations ?? null,
        created_at: new Date().toISOString(),
      };

      setMessages((m) => [
        ...m.filter((x) => x.id !== optimistic.id),
        optimistic,
        { ...assistantMsg, content: answer },
      ]);

      await refreshThreads();
    } catch (e) {
      captureEvent(AnalyticsEvents.ASISTAN_FAILED, { reason: e instanceof Error ? e.message.slice(0, 80) : "unknown" });
      setError(e instanceof Error ? e.message : "Bir hata oluştu");
    } finally {
      setBusy(false);
    }
  };

  const onArchive = async (id: string) => {
    await archiveAsistanThread(id);
    const list = await refreshThreads();
    if (activeId === id) {
      setActiveId(list[0]?.id ?? null);
      setMobileShowChat(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="h-6 w-6 animate-spin text-[#005BEA]" />
      </div>
    );
  }

  if (!isLoggedIn) {
    // Misafirin yazdığı soru kayıttan sonra kaybolmasın
    const nextPath = initialQuestion ? `/asistan?soru=${encodeURIComponent(initialQuestion)}` : "/asistan";
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <SiteNavbar />
        <main className="mx-auto max-w-lg px-4 py-20 text-center">
          <Scale className="mx-auto h-10 w-10 text-[#005BEA]" />
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Hukuk asistanı
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Devam etmek için ücretsiz hesap oluşturun. Sohbetleriniz
            hesabınızda saklanır.
          </p>
          <Button asChild className="mt-6 rounded-xl bg-[#005BEA]">
            <Link href={`/giris?kayit=1&next=${encodeURIComponent(nextPath)}`}>Kayıt ol, sohbetlerin kaybolmasın</Link>
          </Button>
          <Button asChild variant="outline" className="mt-3 rounded-xl">
            <Link href={`/giris?next=${encodeURIComponent(nextPath)}`}>Giriş yap</Link>
          </Button>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#F8FAFC]">
      <SiteNavbar />
      <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col gap-0 px-0 sm:px-4 sm:py-4 lg:flex-row lg:gap-4 lg:px-6">
        {/* Thread list */}
        <aside
          className={cn(
            "flex min-h-0 flex-col border-b border-slate-200 bg-white lg:w-72 lg:shrink-0 lg:rounded-2xl lg:border",
            mobileShowChat && "hidden lg:flex",
            !mobileShowChat && "min-h-0 flex-1 lg:flex-none",
          )}
        >
          <div className="flex shrink-0 items-center justify-between gap-2 p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#005BEA]">
                Clause Asistan
              </p>
              <h1 className="text-lg font-bold text-slate-900">Sohbetlerim</h1>
            </div>
            <Button
              size="sm"
              className="rounded-lg bg-[#005BEA]"
              onClick={() => void startNew()}
            >
              <MessageSquarePlus className="h-4 w-4" />
            </Button>
          </div>
          <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-2 pb-4">
            {threads.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-slate-500">
                Henüz sohbet yok. Bir soru sorun.
              </li>
            ) : (
              threads.map((t) => (
                <li key={t.id} className="group flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(t.id);
                      setMobileShowChat(true);
                    }}
                    className={cn(
                      "min-w-0 flex-1 rounded-xl px-3 py-2.5 text-left text-sm font-medium",
                      activeId === t.id
                        ? "bg-blue-50 text-[#005BEA]"
                        : "text-slate-700 hover:bg-slate-50",
                    )}
                  >
                    <span className="line-clamp-2">{t.title}</span>
                  </button>
                  <button
                    type="button"
                    className="rounded-lg p-2 text-slate-400 opacity-0 hover:bg-slate-100 hover:text-slate-600 group-hover:opacity-100"
                    title="Arşivle"
                    onClick={() => void onArchive(t.id)}
                  >
                    <Archive className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))
            )}
          </ul>
          <div className="shrink-0 border-t border-slate-100 p-3">
            <Link
              href="/hesabim"
              className="text-xs font-semibold text-slate-500 hover:text-[#005BEA]"
            >
              ← Sözleşme arşivi
            </Link>
          </div>
        </aside>

        {/* Chat */}
        <section
          className={cn(
            "flex min-h-0 flex-1 flex-col bg-white lg:rounded-2xl lg:border lg:border-slate-200",
            !mobileShowChat && "hidden lg:flex",
          )}
        >
          <header className="flex shrink-0 items-center gap-2 border-b border-slate-100 px-4 py-3">
            <button
              type="button"
              className="text-sm font-semibold text-[#005BEA] lg:hidden"
              onClick={() => setMobileShowChat(false)}
            >
              ← Liste
            </button>
            <Sparkles className="hidden h-4 w-4 text-[#005BEA] sm:block" />
            <p className="text-sm font-semibold text-slate-800">
              Hukuk asistanı
            </p>
          </header>

          <div
            ref={messagesPaneRef}
            className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
          >
            {loadingMsgs ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
              </div>
            ) : messages.length === 0 ? (
              <div className="mx-auto max-w-md py-8 text-center">
                <Scale className="mx-auto h-8 w-8 text-[#005BEA]" />
                <p className="mt-3 text-base font-semibold text-slate-900">
                  Sorunuzu yazın
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Kısa bir hukuki soru sorun veya metin yapıştırın. Yanıtlar
                  bilgilendirme amaçlıdır; avukat yerine geçmez.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {ASISTAN_EXAMPLE_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      disabled={busy}
                      onClick={() => void send(q)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:border-blue-200 hover:bg-blue-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    "max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    m.role === "user"
                      ? "ml-auto bg-[#005BEA] text-white"
                      : "mr-auto border border-slate-200 bg-slate-50 text-slate-800",
                  )}
                >
                  {m.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none prose-p:my-2 prose-headings:mb-2 prose-headings:mt-3">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {m.content || "…"}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  )}
                </div>
              ))
            )}
            {citations.length > 0 &&
            messages.some((m) => m.role === "assistant") ? (
              <div className="flex flex-wrap gap-1.5">
                {[...new Set(citations)].map((c) => {
                  const src = sources.find((s) => s.label === c);
                  return (
                    <StatuteChip
                      key={c}
                      label={c}
                      snippet={src?.snippet}
                      kind={src?.kind}
                    />
                  );
                })}
              </div>
            ) : null}
            {busy ? (
              <div className="mr-auto flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                Yanıt yazılıyor…
              </div>
            ) : null}
          </div>

          {error ? (
            <p className="shrink-0 px-4 text-sm font-medium text-red-600">
              {error}
            </p>
          ) : null}

          <form
            className="shrink-0 border-t border-slate-100 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={2}
                placeholder="Hukuki sorunuzu yazın veya sözleşme parçası yapıştırın…"
                className="min-h-[48px] flex-1 resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-800 outline-none ring-[#005BEA] placeholder:text-slate-400 focus:ring-2 sm:text-sm"
                disabled={busy}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
              />
              <VoiceInputButton
                disabled={busy}
                onTranscript={(t) =>
                  setInput((prev) => (prev.trim() ? `${prev.trim()} ${t}` : t))
                }
              />
              <Button
                type="submit"
                disabled={busy || !input.trim()}
                className="h-auto rounded-xl bg-[#005BEA] px-4"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="mt-2 text-center text-[11px] text-slate-400">
              Clause avukatlık hizmeti vermez. Kritik kararlarda uzman görüşü
              alın. Sohbet hesabınızda saklanır.
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
