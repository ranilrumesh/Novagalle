import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";

// Guest comments carried over from the previous version of the site.
const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    from: "United Kingdom",
    text: "The Shirodhara treatment was life-changing. I felt my stress melt away instantly. The therapists are true masters.",
    rating: 5,
  },
  {
    name: "Miyuki Tanaka",
    from: "Japan",
    text: "Beautiful location in Galle. The herbal steam bath left my skin feeling incredible. Highly recommend!",
    rating: 5,
  },
  {
    name: "Hans Müller",
    from: "Germany",
    text: "Authentic Ayurveda. Very professional and clean. Best massage I've had in Sri Lanka.",
    rating: 4,
  },
  {
    name: "David Smith",
    from: "Australia",
    text: "A hidden gem. Great value for money. I spent the whole day here.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d) => setI((x) => (x + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const t = TESTIMONIALS[i];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-forest-900 py-24 text-cream md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,#e0c062_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="container relative">
        <SectionHeading light eyebrow="Guest Stories" title="Words from our guests" />

        <div className="mx-auto max-w-3xl text-center">
          <Quote className="mx-auto h-12 w-12 text-gold-400/60" aria-hidden="true" />
          <div className="relative mt-6 min-h-[220px] md:min-h-[180px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
              >
                <div className="mb-5 flex justify-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      className={`h-5 w-5 ${s < t.rating ? "fill-gold-400 text-gold-400" : "text-cream/25"}`}
                    />
                  ))}
                </div>
                <blockquote className="font-serif text-2xl leading-relaxed md:text-3xl">“{t.text}”</blockquote>
                <figcaption className="mt-6">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-cream/60"> · {t.from}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              className="rounded-full border border-cream/20 p-2 hover:border-gold-400"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setI(d)}
                  aria-label={`Show review ${d + 1}`}
                  aria-current={d === i}
                  className={`h-2 rounded-full transition-all ${d === i ? "w-8 bg-gold-400" : "w-2 bg-cream/30"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="rounded-full border border-cream/20 p-2 hover:border-gold-400"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
