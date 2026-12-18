import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, Mail, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { TREATMENTS, displayName, getTreatment } from "../data/treatments";
import { SITE, formatLKR, whatsappLink } from "../data/site";
import { useBooking } from "../context/BookingContext";
import SectionHeading from "./SectionHeading";
import TreatmentIcon from "./TreatmentIcon";

const TIMES = [];
for (let h = 9; h <= 20; h++) {
  for (const m of [0, 30]) {
    const label = `${((h + 11) % 12) + 1}:${m ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
    TIMES.push(label);
  }
}

const QUICK_PICKS = TREATMENTS.filter((t) => t.signature);
const PAIRINGS = ["herbal-steam", "head-massage", "foot-massage"];

const pad = (n) => String(n).padStart(2, "0");
/** Local calendar date as YYYY-MM-DD (toISOString would shift it to UTC). */
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function buildMessage(items, total, form) {
  const lines = [`Hello ${SITE.name}! I'd like to book:`, ""];
  items.forEach((i) => {
    const t = getTreatment(i.id);
    lines.push(
      `• ${displayName(t)}${i.minutes ? ` (${i.minutes} min)` : ""}${i.qty > 1 ? ` × ${i.qty}` : ""} – ${formatLKR(i.price * i.qty)}`,
    );
  });
  lines.push("", `Estimated total: ${formatLKR(total)}`);
  if (form.date) {
    const d = new Date(`${form.date}T12:00:00`);
    lines.push(
      `Preferred date: ${d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}`,
    );
  }
  if (form.time) lines.push(`Preferred time: ${form.time}`);
  if (form.name) lines.push(`Name: ${form.name}`);
  if (form.notes) lines.push(`Notes: ${form.notes}`);
  return lines.join("\n");
}

function QtyStepper({ value, onChange, label }) {
  return (
    <div className="flex items-center rounded-full border border-cream-300 bg-white">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        className="grid h-8 w-8 place-items-center rounded-full text-forest-800 hover:bg-cream-200"
        aria-label={`One fewer ${label}`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center text-sm font-bold" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="grid h-8 w-8 place-items-center rounded-full text-forest-800 hover:bg-cream-200"
        aria-label={`One more ${label}`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export default function BookingPlanner() {
  const { items, setQty, remove, clear, add, total, minutes, count } = useBooking();
  const [form, setForm] = useState({ name: "", date: "", time: "", notes: "" });
  const [minDate, setMinDate] = useState("");

  useEffect(() => setMinDate(isoDate(new Date())), []);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const message = buildMessage(items, total, form);
  const empty = items.length === 0;

  const quickDates = (() => {
    if (!minDate) return [];
    const base = new Date(`${minDate}T12:00:00`);
    return [0, 1, 2].map((offset) => {
      const d = new Date(base);
      d.setDate(base.getDate() + offset);
      return {
        value: isoDate(d),
        label: offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "short" }),
      };
    });
  })();

  return (
    <section id="book" className="relative bg-cream-200/60 py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Plan your visit"
          title="Build your booking"
          intro="Add treatments, choose a day and time, and send your request on WhatsApp. We'll reply to confirm your appointment."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Basket */}
          <div className="card self-start p-6 md:p-8 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-2xl font-semibold text-forest-900">
                <ShoppingBag className="h-5 w-5 text-gold-500" /> Your treatments
                {count > 0 && <span className="text-base font-normal text-ink/50">({count})</span>}
              </h3>
              {!empty && (
                <button type="button" onClick={clear} className="text-sm text-ink/50 hover:text-red-700">
                  Clear all
                </button>
              )}
            </div>

            {empty ? (
              <div className="mt-8 rounded-2xl border-2 border-dashed border-cream-300 p-8 text-center">
                <p className="text-ink/60">Your booking is empty. Start with one of our signature treatments:</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {QUICK_PICKS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => add(t.id, t.options[0].minutes, t.options[0].price)}
                      className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-white px-4 py-2 text-sm font-medium text-forest-900 transition-colors hover:bg-gold-50"
                    >
                      <TreatmentIcon name={t.icon} className="h-4 w-4 text-gold-600" />
                      {t.name}
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
                <a href="#treatments" className="mt-6 inline-block text-sm font-semibold text-forest-700 underline">
                  Or browse the full menu
                </a>
              </div>
            ) : (
              <ul className="mt-6 divide-y divide-cream-200">
                <AnimatePresence initial={false}>
                  {items.map((i) => {
                    const t = getTreatment(i.id);
                    return (
                      <motion.li
                        key={i.key}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-4 overflow-hidden py-4"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600">
                          <TreatmentIcon name={t.icon} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-forest-900">{displayName(t)}</p>
                          <p className="text-sm text-ink/55">
                            {i.minutes ? `${i.minutes} min · ` : ""}
                            {formatLKR(i.price)}
                          </p>
                        </div>
                        <QtyStepper value={i.qty} onChange={(q) => setQty(i.key, q)} label={t.name} />
                        <span className="hidden w-28 text-right font-bold text-forest-900 sm:block">
                          {formatLKR(i.price * i.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => remove(i.key)}
                          className="text-ink/40 hover:text-red-700"
                          aria-label={`Remove ${t.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            )}

            {!empty && (
              <div className="mt-4 flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-forest-900 p-5 text-cream">
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/60">Estimated total</p>
                  <p className="font-serif text-4xl font-semibold text-gold-300">{formatLKR(total)}</p>
                </div>
                {minutes > 0 && (
                  <p className="flex items-center gap-2 text-sm text-cream/70">
                    <Clock className="h-4 w-4" /> about {Math.floor(minutes / 60)}h
                    {minutes % 60 ? ` ${minutes % 60}m` : ""} of treatments
                  </p>
                )}
              </div>
            )}

            {!empty && (() => {
              const extras = PAIRINGS.map(getTreatment).filter((t) => !items.some((i) => i.id === t.id));
              if (!extras.length) return null;
              return (
                <div className="mt-6">
                  <p className="text-sm font-semibold text-forest-900">Pairs well with</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {extras.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => add(t.id, t.options[0].minutes, t.options[0].price)}
                        className="group flex items-center gap-3 rounded-2xl border border-cream-300 bg-cream-100 p-3 text-left transition-colors hover:border-gold-300 hover:bg-white"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold-50 text-gold-600">
                          <TreatmentIcon name={t.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-forest-900">{t.name}</span>
                          <span className="block text-xs text-ink/55">
                            {t.options[0].minutes} min · {formatLKR(t.options[0].price)}
                          </span>
                        </span>
                        <Plus className="h-4 w-4 text-gold-600 transition-transform group-hover:scale-125" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Details form */}
          <form
            className="card flex flex-col gap-5 p-6 md:p-8 lg:col-span-2"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappLink(message), "_blank", "noopener");
            }}
          >
            <h3 className="flex items-center gap-2 text-2xl font-semibold text-forest-900">
              <CalendarDays className="h-5 w-5 text-gold-500" /> When suits you?
            </h3>

            <div>
              <span className="mb-2 block text-sm font-medium text-forest-900">Date</span>
              <div className="mb-2 flex gap-2">
                {quickDates.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, date: d.value }))}
                    aria-pressed={form.date === d.value}
                    className={`flex-1 rounded-xl border px-2 py-2 text-sm font-medium transition-colors ${
                      form.date === d.value
                        ? "border-forest-800 bg-forest-800 text-cream"
                        : "border-cream-300 bg-white hover:border-gold-300"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <label className="sr-only" htmlFor="bk-date">
                Pick another date
              </label>
              <input
                id="bk-date"
                type="date"
                min={minDate || undefined}
                value={form.date}
                onChange={update("date")}
                className="w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="bk-time" className="mb-2 block text-sm font-medium text-forest-900">
                Preferred time
              </label>
              <select
                id="bk-time"
                value={form.time}
                onChange={update("time")}
                className="w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm"
              >
                <option value="">Flexible / any time</option>
                {TIMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bk-name" className="mb-2 block text-sm font-medium text-forest-900">
                Your name
              </label>
              <input
                id="bk-name"
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                placeholder="So we know who's coming"
                className="w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="bk-notes" className="mb-2 block text-sm font-medium text-forest-900">
                Anything we should know? <span className="font-normal text-ink/50">(optional)</span>
              </label>
              <textarea
                id="bk-notes"
                rows={2}
                value={form.notes}
                onChange={update("notes")}
                placeholder="Sore areas, pressure preference, couples booking…"
                className="w-full resize-none rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm"
              />
            </div>

            <button type="submit" disabled={empty} className="btn w-full bg-[#25D366] py-4 text-base text-white hover:bg-[#1ebe5b]">
              <MessageCircle className="h-5 w-5" /> Send booking on WhatsApp
            </button>
            <a
              href={empty ? undefined : `mailto:${SITE.email}?subject=${encodeURIComponent("Booking request")}&body=${encodeURIComponent(message)}`}
              aria-disabled={empty}
              className={`btn w-full border border-forest-800 text-forest-800 hover:bg-forest-50 ${empty ? "pointer-events-none opacity-50" : ""}`}
            >
              <Mail className="h-4 w-4" /> Or send by email
            </a>
            {empty && <p className="-mt-2 text-center text-xs text-ink/50">Add at least one treatment to send a request.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
