import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ as ITEMS } from "../data/faq";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container max-w-3xl">
        <SectionHeading eyebrow="Good to know" title="Frequently asked questions" />
        <div className="space-y-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? "border-gold-300 bg-white shadow-soft" : "border-cream-300 bg-white/50"
                }`}
              >
                <h3 className="font-sans">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-base font-semibold text-forest-900"
                  >
                    {item.q}
                    <Plus
                      className={`h-5 w-5 shrink-0 text-gold-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-ink/70">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
