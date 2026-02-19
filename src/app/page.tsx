import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-10">
      <Navbar />

      {/* HERO SECTION */}
      <section className="text-center py-20">
        <h1 className="text-6xl font-bold mb-6">AI Tools for Everyday Tasks</h1>

        <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
          Write emails, generate replies, summarize text and complete daily work faster using
          Sendora AI.
        </p>

        <Link
          href="/tools/email-writer"
          className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 font-semibold hover:scale-105 transition"
        >
          Start Using Sendora
        </Link>
      </section>

      {/* TOOLS */}
      <section className="grid md:grid-cols-3 gap-6">
        <Tool title="AI Email Writer" href="/tools/email-writer" />
        <Tool title="AI Reply Generator" href="/tools/reply-generator" />
        <Tool title="AI Text Summarizer" href="/tools/text-summarizer" />
        <Tool title="AI Homework Helper" href="/tools/homework-helper" />
        <Tool title="AI CV Generator" href="/tools/cv-generator" />
      </section>
    </main>
  );
}

function Tool({ title, href }: { title: string; href: string }) {
  return (
    <Link href={href} className="glass p-6 hover:scale-105 transition block">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-white/50 mt-2">Open tool →</p>
    </Link>
  );
}
