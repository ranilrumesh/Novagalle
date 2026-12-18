import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Check, ChevronDown, Clock, Plus, Search } from "lucide-react";
import { CATEGORIES, TREATMENTS, displayName } from "../data/treatments";
import { formatLKR } from "../data/site";
import { useBooking } from "../context/BookingContext";
import { toast } from "../hooks/use-toast";
import SectionHeading from "./SectionHeading";
import TreatmentIcon from "./TreatmentIcon";

const DURATION_FILTERS = [
  { id: "all", label: "Any length" },
  { id: "short", label: "Up to 45 min", test: (m) => m && m <= 45 },
  { id: "60", label: "60 min", test: (m) => m === 60 },
  { id: "long", label: "90 min +", test: (m) => m >= 90 },
];

function useAddToBooking() {
  const { add } = useBooking();
  return (t, opt) => {
    add(t.id, opt.minutes, opt.price);
    toast({
      title: `${displayName(t)} added`,
      description: `${opt.minutes ? `${opt.minutes} min · ` : ""}${formatLKR(opt.price)}. Review it in “Plan your visit”.`,
    });
  };
}

function MassageCard({ t }) {
  const [optIndex, setOptIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const { has } = useBooking();
  const addToBooking = useAddToBooking();
  const opt = t.options[optIndex];
  const added = has(t.id, opt.minutes);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="card group relative flex flex-col p-6 transition-shadow hover:shadow-glow"
      itemScope
      itemType="https://schema.org/Service"
    >
      {t.signature && (
        <span className="absolute right-5 top-5 rounded-full bg-gold-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-700">
          Signature
        </span>
      )}
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-gold-100 to-cream-200 text-gold-600 ring-1 ring-gold-200 transition-transform group-hover:scale-105">
          <TreatmentIcon name={t.icon} className="h-7 w-7" />
        </span>
        <div className="pr-16">
          <h3 className="text-2xl font-semibold leading-tight text-forest-900" itemProp="name">
            {t.name}
          </h3>
          <p className="mt-1 text-sm italic text-gold-600">{t.tagline}</p>
        </div>
      </div>

      {/* Duration selector */}
      <div className="mt-6 flex gap-2" role="radiogroup" aria-label={`${t.name} duration`}>
        {t.options.map((o, i) => (
          <button
            key={o.minutes}
            type="button"
            role="radio"
            aria-checked={i === optIndex}
            onClick={() => setOptIndex(i)}
            className={`flex-1 rounded-2xl border px-3 py-2.5 text-left transition-all ${
              i === optIndex
                ? "border-forest-800 bg-forest-800 text-cream shadow-soft"
                : "border-cream-300 bg-cream-100 text-forest-900 hover:border-gold-300"
            }`}
          >
            <span className="flex items-center gap-1 text-xs opacity-80">
              <Clock className="h-3 w-3" /> {o.minutes} min
            </span>
            <span className="mt-0.5 block font-bold">{formatLKR(o.price)}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-5 flex items-center gap-1 self-start text-sm font-semibold text-forest-700 hover:text-forest-500"
      >
        {open ? "Hide details" : "What's included"}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm leading-relaxed text-ink/75" itemProp="description">
              {t.description}
            </p>
            {t.focus && (
              <ul className="mt-4 space-y-2">
                {t.focus.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-forest-800">
                    <Check className="h-4 w-4 text-gold-500" /> {f}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={() => addToBooking(t, opt)}
          className={`btn w-full py-3.5 ${
            added ? "bg-forest-100 text-forest-800 hover:bg-forest-200" : "btn-forest"
          }`}
        >
          {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {added ? "Added · add another" : `Add ${opt.minutes} min to booking`}
        </button>
      </div>
    </motion.article>
  );
}

function ListRow({ t }) {
  const { has } = useBooking();
  const addToBooking = useAddToBooking();
  const opt = t.options[0];
  const added = has(t.id, opt.minutes);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-4 rounded-2xl border border-transparent px-3 py-3 transition-colors hover:border-cream-300 hover:bg-white sm:px-4"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-200">
        <TreatmentIcon name={t.icon} />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-sans text-base font-semibold text-forest-900">
          {t.name}
          {t.signature && (
            <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-wider text-gold-600">
              ★ Signature
            </span>
          )}
        </h3>
        {t.category !== "wax" && t.description && (
          <p className="line-clamp-2 text-sm text-ink/60">{t.description}</p>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
        {opt.minutes && (
          <span className="flex items-center gap-1 text-xs font-medium text-ink/60">
            <Clock className="h-3 w-3" /> {opt.minutes} min
          </span>
        )}
        <span className="price-pill">{formatLKR(opt.price)}</span>
      </div>
      <button
        type="button"
        onClick={() => addToBooking(t, opt)}
        aria-label={`Add ${displayName(t)} to booking`}
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors ${
          added ? "bg-forest-100 text-forest-700" : "bg-gold-400 text-forest-950 hover:bg-gold-300"
        }`}
      >
        {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </button>
    </motion.li>
  );
}

export default function Treatments() {
  const [category, setCategory] = useState("massage");
  const [duration, setDuration] = useState("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const durTest = DURATION_FILTERS.find((d) => d.id === duration)?.test;
    return TREATMENTS.filter((t) => {
      if (q) {
        const hay = `${t.name} ${t.tagline} ${t.description || ""} ${(t.focus || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      } else if (t.category !== category) return false;
      if (durTest && !t.options.some((o) => durTest(o.minutes))) return false;
      return true;
    });
  }, [category, duration, query]);

  const massages = list.filter((t) => t.category === "massage");
  const others = list.filter((t) => t.category !== "massage");

  return (
    <section id="treatments" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-cream-200 to-transparent" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Treatment Menu & Prices"
          title="Choose your treatment"
          intro="Clear prices in Sri Lankan rupees. Pick a duration, add treatments to your booking, and send it to us on WhatsApp in one tap."
        />

        {/* Controls */}
        <div className="mx-auto mb-10 flex max-w-4xl flex-col gap-4">
          <LayoutGroup id="cats">
            <div
              role="tablist"
              aria-label="Treatment categories"
              className="no-scrollbar mx-auto flex max-w-full gap-1 overflow-x-auto rounded-full border border-cream-300 bg-white p-1.5 shadow-soft"
            >
              {CATEGORIES.map((c) => {
                const active = !query && category === c.id;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setCategory(c.id);
                      setQuery("");
                      setDuration("all");
                    }}
                    className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      active ? "text-cream" : "text-forest-900 hover:text-forest-600"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cat-pill"
                        className="absolute inset-0 rounded-full bg-forest-800"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="relative">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <label className="relative w-full sm:w-72">
              <span className="sr-only">Search treatments</span>
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search e.g. back, oil, feet…"
                className="w-full rounded-full border border-cream-300 bg-white py-2.5 pl-10 pr-4 text-sm placeholder:text-ink/40 focus:border-gold-400"
              />
            </label>
            {(category !== "wax" || query) && (
              <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto">
                {DURATION_FILTERS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDuration(d.id)}
                    aria-pressed={duration === d.id}
                    className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      duration === d.id
                        ? "border-gold-400 bg-gold-100 text-gold-700"
                        : "border-cream-300 bg-white text-ink/70 hover:border-gold-300"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {list.length === 0 && (
          <p className="py-12 text-center text-ink/60">
            No treatments match. Try another word, or{" "}
            <button
              className="font-semibold text-forest-700 underline"
              onClick={() => {
                setQuery("");
                setDuration("all");
              }}
            >
              reset filters
            </button>
            .
          </p>
        )}

        {massages.length > 0 && (
          <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {massages.map((t) => (
                <MassageCard key={t.id} t={t} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {others.length > 0 && (
          <div className={`card mx-auto max-w-4xl p-3 sm:p-6 ${massages.length ? "mt-10" : ""}`}>
            <ul className="divide-y divide-cream-200">
              <AnimatePresence mode="popLayout">
                {others.map((t) => (
                  <ListRow key={t.id} t={t} />
                ))}
              </AnimatePresence>
            </ul>
          </div>
        )}

        <details className="group mx-auto mt-12 max-w-4xl rounded-3xl border border-cream-300 bg-white/60 p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-xl font-semibold text-forest-900">
            Full price list at a glance
            <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {CATEGORIES.map((c) => (
              <div key={c.id}>
                <h3 className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  {c.label}
                </h3>
                <table className="w-full text-sm">
                  <tbody>
                    {TREATMENTS.filter((t) => t.category === c.id).map((t) => (
                      <tr key={t.id} className="border-b border-cream-200 align-top last:border-0">
                        <th scope="row" className="py-2 pr-2 text-left font-medium text-forest-900">
                          {t.shortName || t.name}
                        </th>
                        <td className="py-2 text-right text-ink/70">
                          {t.options.map((o) => (
                            <span key={o.minutes ?? "x"} className="block whitespace-nowrap">
                              {o.minutes ? `${o.minutes}′ · ` : ""}
                              {formatLKR(o.price)}
                            </span>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </details>

        <p className="mt-10 text-center text-sm text-ink/60">
          Not sure which to pick?{" "}
          <a href="#finder" className="font-semibold text-forest-700 underline decoration-gold-400 underline-offset-4">
            Take the 20-second treatment finder
          </a>
        </p>
      </div>
    </section>
  );
}
