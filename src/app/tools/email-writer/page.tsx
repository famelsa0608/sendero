import Navbar from "@/components/Navbar";
import EmailWriterShell from "./shell";

export default function EmailWriterPage() {
  return (
    <main className="min-h-screen p-10">
      <Navbar />
      <EmailWriterShell />
    </main>
  );
}
