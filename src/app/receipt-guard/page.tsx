import type { Metadata } from "next";
import Link from "next/link";
import { ReceiptGuard } from "@/components/ReceiptGuard";
import { site } from "@/lib/data";

const description = "Paste a receipt and see what you can still return, what was recalled, and the message to send. A demo built on the Pricemend MCP server.";

export const metadata: Metadata = {
  title: "Receipt Guard",
  description,
  alternates: { canonical: "/receipt-guard" },
  openGraph: { title: "Receipt Guard", description, url: `${site.url}/receipt-guard` },
  robots: { index: false },
};

export default function ReceiptGuardPage() {
  return (
    <div className="min-h-screen bg-paper text-ink [color-scheme:light]">
      <header className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-5 sm:px-8">
        <span className="font-mono text-[13px] font-semibold tracking-tight">receipt guard</span>
        <Link href="/" className="text-[14px] text-black/60 transition hover:text-black">Built by {site.name}</Link>
      </header>
      <main className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8">
        <div className="max-w-[760px] pt-6 pb-10 sm:pt-8">
          <h1 className="display text-[clamp(2.3rem,6vw,4.2rem)] leading-[1.02] text-balance">What can you still get back?</h1>
          <p className="mt-5 text-[17px] leading-relaxed text-black/65">
            Paste a receipt or an order email. You see the last day to return each item, whether any of it was recalled, and the message to send to the store.
          </p>
        </div>
        <ReceiptGuard />
      </main>
      <footer className="border-t border-black/10">
        <div className="mx-auto max-w-[1180px] space-y-2 px-5 py-8 text-[13px] leading-relaxed text-black/55 sm:px-8">
          <p>
            Store rules, deadlines and recall notices come from the <a href="https://pricemend.com/mcp" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">Pricemend MCP server</a>. Always check the store&apos;s own page before you rely on a date. Recall checks cover US notices.
          </p>
          <p>Your text is sent to Pricemend to be read. This page does not save it. Take out card numbers first. A demo by {site.name}, not run by Pricemend or any store.</p>
        </div>
      </footer>
    </div>
  );
}
