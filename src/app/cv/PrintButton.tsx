"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-lg bg-[#111] px-4 py-2 text-[14px] font-semibold text-white hover:bg-black"
    >
      Download PDF
    </button>
  );
}
