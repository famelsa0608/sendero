"use client";

import { useMemo, useState } from "react";

type ApiOk = { text: string };
type ApiErr = { error: string };

function getErrorMessage(err: unknown) {
  if (err instanceof Error) return err.message;
  return "Unknown error";
}

export default function ClientForm({ onGenerate }: { onGenerate: (text: string) => void }) {
  const [recipient, setRecipient] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [tone, setTone] = useState<string>("");
  const [details, setDetails] = useState<string>("");

  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState<string>("");

  const canGenerate = useMemo(() => {
    return (
      recipient.trim().length > 0 &&
      topic.trim().length > 0 &&
      tone.trim().length > 0 &&
      details.trim().length > 0 &&
      !isLoading
    );
  }, [recipient, topic, tone, details, isLoading]);

  async function handleGenerate() {
    setErr("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/email-writer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipient, topic, tone, details }),
      });

      const data = (await res.json()) as Partial<ApiOk & ApiErr>;

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      onGenerate(data.text || "");
    } catch (e: unknown) {
      setErr(getErrorMessage(e));
      onGenerate("");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="glass p-6">
      <h2 className="text-xl font-semibold mb-4">Email Ayarları</h2>

      <div className="space-y-4">
        <Field label="Kime yazıyorsun?">
          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Örn: Sevgilim, Patronum, Ev sahibim, Müşteri hizmetleri..."
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none"
          />
        </Field>

        <Field label="Konu ne?">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Örn: Ayrılık mesajı, Zam isteme, Şikayet, İzin talebi..."
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none"
          />
        </Field>

        <Field label="Ton nasıl olsun?">
          <input
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            placeholder="Örn: Resmi, Kibar, Profesyonel, Net, Duygusal..."
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none"
          />
          <p className="text-xs text-white/40 mt-2">Not: Küfür/hakaret içeren tonlar desteklenmez.</p>
        </Field>

        <Field label="Ek detay (kısa anlat)">
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Örn: beni aldattı, güvenim kırıldı, artık devam etmek istemiyorum..."
            className="w-full min-h-[160px] rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none resize-none"
          />
        </Field>

        {err && (
          <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
            {err}
          </div>
        )}

        <button
          type="button"
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="w-full px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-600 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.01] transition"
        >
          {isLoading ? "Generating..." : "Generate"}
        </button>

        <p className="text-xs text-white/40">API çağrısı server tarafında yapılır; key tarayıcıya düşmez.</p>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm text-white/70 mb-2">{label}</label>
      {children}
    </div>
  );
}
