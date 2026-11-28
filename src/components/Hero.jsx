import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { WHATSAPP_BOOKING_URL } from "../lib/links";

const HERO_IMAGE = "/assets/spa-treatment-NR7LtUQj.jpeg";

const AVATARS = [
  { alt: "Client 1", src: "https://images.unsplash.com/photo-1694157263770-1a844cb0f6e0" },
  { alt: "Client 2", src: "https://images.unsplash.com/photo-1590895178913-3d3472310a47" },
  { alt: "Client 3", src: "https://images.unsplash.com/photo-1694157263770-1a844cb0f6e0" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-slate-950"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f4f7fe] dark:bg-slate-900 rounded-bl-[100px] z-0" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-emerald-100 dark:bg-emerald-900/20 rounded-full blur-3xl z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-medium text-sm mb-6">
              <Sparkles className="h-4 w-4" />
              <span>#1 Luxury Ayurvedic Spa in Galle</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-slate-800 dark:text-white">
              {"Restore Balance to "}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                Body, Mind &amp; Soul
              </span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-lg">
              Experience authentic Sri Lankan Ayurveda treatments in a serene
              coastal sanctuary. Let the waves of relaxation wash over you at
              Novagalle Wellness.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => window.open(WHATSAPP_BOOKING_URL, "_blank")}
                className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 text-lg shadow-lg shadow-emerald-200 dark:shadow-none hover:shadow-xl transition-all"
              >
                Book Appointment
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 px-8 h-12 text-lg"
              >
                <a href="#pricing">View Treatments</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img
                alt="Spa Treatment in Galle"
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-700"
                src={HERO_IMAGE}
              />
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-10 -left-10 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl max-w-xs z-20"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="flex -space-x-4">
                  {AVATARS.map((avatar, index) => (
                    <div
                      key={index}
                      className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white overflow-hidden"
                    >
                      <img alt={avatar.alt} src={avatar.src} />
                    </div>
                  ))}
                </div>
                <div className="font-bold text-lg">500+</div>
              </div>
              <p className="text-sm text-slate-500">
                Happy clients from around the world have found peace here.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
