"use client";

import { useState } from "react";
import ClientForm from "./ClientForm";

export default function EmailWriterShell() {
  const [output, setOutput] = useState<string>("");

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">AI Email Writer</h1>
      <p className="text-white/60 mb-8">
        Kime yazdığını, konuyu ve tonu yaz. Sendora e-postayı hazırlasın.
      </p>

      <div className="grid lg:grid-cols-2 gap-6">
        <ClientForm onGenerate={setOutput} />

        <div className="glass p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Çıktı</h2>
            <button
              type="button"
              onClick={() => {
                if (!output) return;
                navigator.clipboard.writeText(output);
              }}
              className="text-sm px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              Copy
            </button>
          </div>

          <pre className="whitespace-pre-wrap text-white/80 text-sm leading-6 min-h-[240px]">
            {output || "Henüz çıktı yok. Soldan doldurup Generate bas."}
          </pre>
        </div>
      </div>
    </div>
  );
}
