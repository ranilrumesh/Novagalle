import { motion } from "framer-motion";
import { Heart, Leaf, Sun } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Leaf, title: "100% Natural", desc: "Organic herbal oils" },
  { icon: Heart, title: "Expert Care", desc: "Certified therapists" },
  { icon: Sun, title: "Holistic", desc: "Mind & Body focus" },
];

const GALLERY_IMAGES = [
  {
    alt: "Herbal ingredients",
    src: "https://images.unsplash.com/photo-1610635366300-29658a5313f5",
    wrapper: "rounded-3xl overflow-hidden shadow-lg h-64",
  },
  {
    alt: "Meditation",
    src: "https://images.unsplash.com/photo-1549743417-9cb59bfa96c1",
    wrapper: "rounded-3xl overflow-hidden shadow-lg h-48",
  },
  {
    alt: "Spa interior",
    src: "https://images.unsplash.com/photo-1676536162760-aa58b48d2e89",
    wrapper: "rounded-3xl overflow-hidden shadow-lg h-48",
  },
  {
    alt: "Therapist",
    src: "https://images.unsplash.com/photo-1556760544-74068565f05c",
    wrapper: "rounded-3xl overflow-hidden shadow-lg h-64",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className={GALLERY_IMAGES[0].wrapper}>
                  <img
                    alt={GALLERY_IMAGES[0].alt}
                    className="w-full h-full object-cover"
                    src={GALLERY_IMAGES[0].src}
                  />
                </div>
                <div className={GALLERY_IMAGES[1].wrapper}>
                  <img
                    alt={GALLERY_IMAGES[1].alt}
                    className="w-full h-full object-cover"
                    src={GALLERY_IMAGES[1].src}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className={GALLERY_IMAGES[2].wrapper}>
                  <img
                    alt={GALLERY_IMAGES[2].alt}
                    className="w-full h-full object-cover"
                    src={GALLERY_IMAGES[2].src}
                  />
                </div>
                <div className={GALLERY_IMAGES[3].wrapper}>
                  <img
                    alt={GALLERY_IMAGES[3].alt}
                    className="w-full h-full object-cover"
                    src={GALLERY_IMAGES[3].src}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm">
              About Novagalle Wellness
            </span>
            <h2 className="text-4xl font-bold mt-4 mb-6 text-slate-800 dark:text-white">
              {"Ancient Wisdom Meets "}
              <br />
              {" Modern Luxury in Galle"}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-lg">
              Nestled in the historic city of Galle, Novagalle Wellness
              Ayurvedic Spa is a sanctuary dedicated to the restoration of your
              body and mind. We blend traditional Sri Lankan Ayurvedic practices
              with modern wellness techniques to create a truly transformative
              experience.
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Our expert practitioners use only the finest natural herbs and
              oils, sourced locally to ensure purity and potency. Whether you
              seek relief from stress, rejuvenation of the skin, or deep
              physical healing, our personalized treatments are designed to
              bring you back to your center.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {HIGHLIGHTS.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#F4F7FE] dark:bg-slate-900 p-4 rounded-2xl text-center hover:shadow-lg transition-shadow"
                >
                  <div className="mx-auto w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-emerald-600 shadow-sm mb-3">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-slate-800 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
