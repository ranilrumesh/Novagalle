import { HandHeart, Leaf, MapPin, Waves } from "lucide-react";
import { IMAGES, STOCK, unsplash } from "../data/site";
import Reveal from "./Reveal";

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "Natural herbal oils",
    desc: "Traditional Ayurvedic oils and herbs, sourced in Sri Lanka.",
  },
  {
    icon: HandHeart,
    title: "Tailored to you",
    desc: "Tell us where it hurts. Every massage is adjusted to your body.",
  },
  {
    icon: Waves,
    title: "Made for travellers",
    desc: "Surfer recovery, sightseeing fatigue and long-flight stiffness.",
  },
  {
    icon: MapPin,
    title: "Minutes from the Fort",
    desc: "A calm retreat just outside the bustle of Galle Fort.",
  },
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden py-24 md:py-32">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="grid grid-cols-5 grid-rows-6 gap-4" style={{ height: "min(620px, 120vw)" }}>
            <figure className="col-span-3 row-span-4 overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={unsplash(STOCK.hands, 900)}
                alt="Therapist giving a back massage"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <figure className="col-span-2 row-span-3 overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={IMAGES.oils}
                alt="Shelves of Ayurvedic herbal oils at Nova Galle Wellness"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <figure className="col-span-2 row-span-3 overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={IMAGES.buddha}
                alt="Stone Buddha statue in the garden"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="col-span-3 row-span-2 flex items-center gap-4 rounded-[2rem] bg-forest-800 p-6 text-cream">
              <img src={IMAGES.logo} alt="" className="h-14 w-14 rounded-full ring-1 ring-gold-400" loading="lazy" />
              <p className="font-serif text-xl leading-snug">
                “Balance in body <span className="italic text-gold-300">&amp;</span> mind.”
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">About Nova Galle Wellness</span>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-forest-900 md:text-5xl">
              Sri Lankan Ayurveda, <span className="italic text-gold-600">made personal</span>
            </h2>
            <div className="gold-rule my-6" />
            <p className="text-lg leading-relaxed text-ink/75">
              Nova Galle Wellness is a calm Ayurvedic spa in Galle, on Sri Lanka's south coast. We
              combine time-honoured Sri Lankan Ayurvedic techniques with modern massage, from
              gentle relaxation to deep tissue work.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              Whether you have been paddling out at the surf breaks, walking the ramparts of the
              Fort, or simply need to switch off, our therapists listen first and then shape the
              treatment around you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.title} delay={0.08 * i}>
                <div className="flex h-full gap-4 rounded-2xl border border-cream-300 bg-white/70 p-5 transition-shadow hover:shadow-soft">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-800 text-gold-300">
                    <h.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-bold text-forest-900">{h.title}</h3>
                    <p className="mt-1 text-sm text-ink/65">{h.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
