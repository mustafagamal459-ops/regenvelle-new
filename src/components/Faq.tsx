import { useState } from "react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-moss/15 border-y border-moss/15">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-6 text-start"
              aria-expanded={isOpen}
            >
              <span className="font-display text-2xl text-moss">{it.q}</span>
              <span
                className={`shrink-0 w-9 h-9 rounded-full border border-moss/30 grid place-items-center text-moss transition-transform duration-300 ${
                  isOpen ? "rotate-45 bg-moss text-ivory" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}
            >
              <p className="overflow-hidden text-ink/65 leading-relaxed max-w-2xl">{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
