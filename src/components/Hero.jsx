import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { SITE, STOCK, unsplash, whatsappLink } from "../data/site";
import { useOpenStatus } from "../hooks/use-open-status";

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const isOpen = useOpenStatus();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest-950">
      <img
        src={unsplash(STOCK.hero, 1920)}
        srcSet={`${unsplash(STOCK.hero, 800)} 800w, ${unsplash(STOCK.hero, 1400)} 1400w, ${unsplash(STOCK.hero, 1920)} 1920w`}
        sizes="100vw"
        alt="Therapist pouring warm herbal oil for an Ayurvedic massage at Nova Galle Wellness"
        fetchpriority="high"
        className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-forest-900/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />

      <div className="container relative z-10 pb-24 pt-32">
        <div className="max-w-2xl">
          <motion.div {...fade(0.1)} className="flex flex-wrap items-center gap-3">
            <span className="eyebrow text-gold-300">Ayurveda Spa · Galle, Sri Lanka</span>
            {isOpen !== null && (
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  isOpen ? "bg-forest-500/30 text-forest-100" : "bg-white/10 text-cream/70"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${isOpen ? "animate-pulse bg-green-400" : "bg-cream/50"}`} />
                {isOpen ? "Open now" : "Closed now · opens 9 AM"}
              </span>
            )}
          </motion.div>

          <motion.h1
            {...fade(0.2)}
            className="mt-6 text-5xl font-semibold leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
          >
            Ayurvedic Massage &amp; Spa in{" "}
            <span className="bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 bg-clip-text italic text-transparent">
              Galle
            </span>
          </motion.h1>

          <motion.p {...fade(0.35)} className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
            Authentic Sri Lankan Ayurveda, deep tissue and surfer recovery massages, Shirodhara and
            herbal steam baths, just minutes from Galle Fort. Book in seconds on WhatsApp.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#treatments" className="btn-gold px-8 py-4 text-base">
              Explore Treatments <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink(`Hello ${SITE.name}, I would like to book an appointment.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-8 py-4 text-base text-cream"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </motion.div>

          <motion.dl
            {...fade(0.65)}
            className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-cream/15 pt-8 text-cream"
          >
            <div>
              <dt className="text-xs uppercase tracking-widest text-cream/60">Massages from</dt>
              <dd className="mt-1 font-serif text-2xl text-gold-300">LKR 5,000</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs uppercase tracking-widest text-cream/60">
                <Clock className="h-3 w-3" /> Hours
              </dt>
              <dd className="mt-1 font-serif text-2xl text-gold-300">9am – 10pm</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1 text-xs uppercase tracking-widest text-cream/60">
                <MapPin className="h-3 w-3" /> Location
              </dt>
              <dd className="mt-1 font-serif text-2xl text-gold-300">Near the Fort</dd>
            </div>
          </motion.dl>
        </div>
      </div>

      <a
        href="#treatments"
        aria-label="Scroll to treatments"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-12 w-7 justify-center rounded-full border border-cream/40 pt-2">
          <span className="h-2 w-1 animate-float rounded-full bg-gold-300" />
        </span>
      </a>
    </section>
  );
}
