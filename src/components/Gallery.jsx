import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { IMAGES, STOCK, unsplash } from "../data/site";
import SectionHeading from "./SectionHeading";

const ITEMS = [
  { src: unsplash(STOCK.stones, 1400), thumb: unsplash(STOCK.stones, 800), alt: "Hot stone massage", span: "md:col-span-2 md:row-span-2" },
  { src: IMAGES.oils, alt: "Our Ayurvedic oil collection", span: "md:row-span-2" },
  { src: IMAGES.buddha, alt: "Buddha statue in our garden" },
  { src: unsplash(STOCK.facial, 1400), thumb: unsplash(STOCK.facial, 700), alt: "Natural facial treatment" },
  { src: IMAGES.galle, alt: "Galle Fort lighthouse, minutes from the spa", span: "md:col-span-2" },
  { src: IMAGES.lounge, alt: "Relaxation lounge at Nova Galle Wellness" },
  { src: unsplash(STOCK.oilsMood, 1400), thumb: unsplash(STOCK.oilsMood, 700), alt: "Aromatherapy essential oils" },
];

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const open = index !== null;

  const go = useCallback((dir) => setIndex((i) => (i + dir + ITEMS.length) % ITEMS.length), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title="A glimpse of our sanctuary"
          intro="Herbal oils, quiet corners and the sea air of Galle."
        />

        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {ITEMS.map((item, i) => (
            <motion.button
              key={item.alt}
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${item.span || ""}`}
              aria-label={`Open photo: ${item.alt}`}
            >
              <img
                src={item.thumb || item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-forest-950/70 via-transparent to-transparent p-4 text-left text-sm font-medium text-cream opacity-0 transition-opacity group-hover:opacity-100">
                {item.alt}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-950/95 p-4"
            onClick={() => setIndex(null)}
          >
            <motion.img
              key={index}
              src={ITEMS[index].src}
              alt={ITEMS[index].alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-cream/80">
              {ITEMS[index].alt} · {index + 1}/{ITEMS.length}
            </p>
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-cream hover:bg-white/20"
              onClick={() => setIndex(null)}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            {[
              { dir: -1, Icon: ChevronLeft, cls: "left-4", label: "Previous photo" },
              { dir: 1, Icon: ChevronRight, cls: "right-4", label: "Next photo" },
            ].map(({ dir, Icon, cls, label }) => (
              <button
                key={dir}
                type="button"
                className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-cream hover:bg-white/20 ${cls}`}
                onClick={(e) => {
                  e.stopPropagation();
                  go(dir);
                }}
                aria-label={label}
              >
                <Icon className="h-6 w-6" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
