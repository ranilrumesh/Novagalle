import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Plus, RotateCcw, Sparkles } from "lucide-react";
import { TREATMENTS, displayName } from "../data/treatments";
import { formatLKR } from "../data/site";
import { useBooking } from "../context/BookingContext";
import { toast } from "../hooks/use-toast";
import SectionHeading from "./SectionHeading";
import TreatmentIcon from "./TreatmentIcon";

const STEPS = [
  {
    key: "goal",
    question: "What does your body need today?",
    options: [
      { value: "sport", label: "Recovery after surfing or sport", emoji: "🏄" },
      { value: "sightseeing", label: "Tired legs from sightseeing", emoji: "🧭" },
      { value: "tension", label: "Release deep knots & tension", emoji: "💪" },
      { value: "relax", label: "Pure relaxation & sleep", emoji: "🌙" },
      { value: "ayurveda", label: "An authentic Ayurveda ritual", emoji: "🌿" },
      { value: "beauty", label: "Skin, face & beauty", emoji: "✨" },
    ],
  },
  {
    key: "time",
    question: "How much time do you have?",
    options: [
      { value: "short", label: "Under an hour", emoji: "⏱️" },
      { value: "60", label: "About an hour", emoji: "🕐" },
      { value: "long", label: "90 minutes or more", emoji: "🛋️" },
    ],
  },
  {
    key: "pressure",
    question: "What pressure do you prefer?",
    skipIf: (a) => a.goal === "beauty",
    options: [
      { value: "gentle", label: "Gentle & soothing", emoji: "🪶" },
      { value: "medium", label: "Medium, balanced", emoji: "🤲" },
      { value: "firm", label: "Firm & deep", emoji: "🪨" },
      { value: "any", label: "No preference", emoji: "🤷" },
    ],
  },
];

const PRESSURE_RANK = { gentle: 0, medium: 1, firm: 2 };

function pickOption(t, time) {
  const fits = {
    short: (m) => m !== null && m <= 45,
    60: (m) => m === 60,
    long: (m) => m >= 90,
  }[time];
  return t.options.find((o) => fits(o.minutes)) || t.options[0];
}

function recommend(a) {
  return TREATMENTS.filter((t) => t.category !== "wax")
    .map((t) => {
      let score = 0;
      const gi = t.goals.indexOf(a.goal);
      if (gi === 0) score += 12;
      else if (gi > 0) score += 9;
      const opt = pickOption(t, a.time);
      const fitsTime =
        (a.time === "short" && opt.minutes !== null && opt.minutes <= 45) ||
        (a.time === "60" && opt.minutes === 60) ||
        (a.time === "long" && opt.minutes >= 90) ||
        opt.minutes === null;
      if (fitsTime) score += 4;
      if (a.pressure && a.pressure !== "any" && t.pressure) {
        const diff = Math.abs(PRESSURE_RANK[a.pressure] - PRESSURE_RANK[t.pressure]);
        score += diff === 0 ? 3 : diff === 1 ? 1 : -2;
      }
      if (t.signature) score += 0.5;
      return { t, opt, score };
    })
    .sort((x, y) => y.score - x.score)
    .slice(0, 3);
}

export default function TreatmentFinder() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const { add, has } = useBooking();

  const activeSteps = STEPS.filter((s) => !s.skipIf?.(answers));
  const done = step >= activeSteps.length;
  const results = useMemo(() => (done ? recommend(answers) : []), [done, answers]);
  const current = activeSteps[step];

  const choose = (value) => {
    setAnswers((a) => ({ ...a, [current.key]: value }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section id="finder" className="relative overflow-hidden bg-forest-900 py-24 text-cream md:py-32">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-forest-400/20 blur-3xl" />

      <div className="container relative">
        <SectionHeading
          light
          eyebrow="Treatment Finder"
          title="Not sure what to book?"
          intro="Answer three quick questions and we'll suggest the treatments that suit you best."
        />

        <div className="mx-auto max-w-3xl rounded-[2rem] border border-cream/10 bg-white/5 p-6 backdrop-blur md:p-10">
          {/* progress */}
          <div className="mb-8 flex items-center gap-2" aria-hidden="true">
            {activeSteps.map((s, i) => (
              <span
                key={s.key}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                  i < step || done ? "bg-gold-400" : i === step ? "bg-gold-400/50" : "bg-cream/15"
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={current.key}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm text-cream/60">
                  Question {step + 1} of {activeSteps.length}
                </p>
                <h3 className="mt-2 text-3xl font-semibold md:text-4xl">{current.question}</h3>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {current.options.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      onClick={() => choose(o.value)}
                      className="group flex items-center gap-4 rounded-2xl border border-cream/15 bg-forest-800/60 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-forest-800"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-cream/10 text-xl transition-transform group-hover:scale-110">
                        {o.emoji}
                      </span>
                      <span className="font-medium">{o.label}</span>
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="mt-6 inline-flex items-center gap-1 text-sm text-cream/60 hover:text-cream"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center gap-2 text-gold-300">
                  <Sparkles className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-widest">Your best matches</span>
                </div>
                <ol className="mt-6 space-y-3">
                  {results.map(({ t, opt }, i) => {
                    const added = has(t.id, opt.minutes);
                    return (
                      <motion.li
                        key={t.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i }}
                        className={`flex flex-wrap items-center gap-4 rounded-2xl p-4 sm:flex-nowrap ${
                          i === 0 ? "bg-cream text-forest-900" : "bg-forest-800/70"
                        }`}
                      >
                        <span
                          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
                            i === 0 ? "bg-gold-100 text-gold-600" : "bg-cream/10 text-gold-300"
                          }`}
                        >
                          <TreatmentIcon name={t.icon} className="h-6 w-6" />
                        </span>
                        <div className="min-w-0 flex-1">
                          {i === 0 && (
                            <span className="text-[11px] font-bold uppercase tracking-widest text-gold-600">
                              Top pick
                            </span>
                          )}
                          <h4 className="font-serif text-2xl font-semibold leading-tight">{displayName(t)}</h4>
                          <p className={`text-sm ${i === 0 ? "text-ink/60" : "text-cream/60"}`}>
                            {opt.minutes ? `${opt.minutes} min · ` : ""}
                            {formatLKR(opt.price)} · {t.tagline}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            add(t.id, opt.minutes, opt.price);
                            toast({ title: `${displayName(t)} added to your booking` });
                          }}
                          className={`btn w-full sm:w-auto ${
                            added
                              ? "bg-forest-100 text-forest-800"
                              : i === 0
                                ? "btn-forest"
                                : "bg-gold-400 text-forest-950 hover:bg-gold-300"
                          }`}
                        >
                          {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          {added ? "Added" : "Add"}
                        </button>
                      </motion.li>
                    );
                  })}
                </ol>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#book" className="btn-gold">
                    Plan my visit
                  </a>
                  <button type="button" onClick={reset} className="btn-ghost text-cream">
                    <RotateCcw className="h-4 w-4" /> Start again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
