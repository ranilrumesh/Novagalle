import { motion } from "framer-motion";
import {
  Droplets,
  Flower,
  Footprints,
  Gift,
  Palette,
  Sparkles,
  Waves,
} from "lucide-react";
import { Button } from "./ui/button";

const SERVICES = [
  {
    icon: Flower,
    title: "Full Body Massage",
    description:
      "A deeply relaxing massage using warm herbal oils to release tension and improve circulation.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Droplets,
    title: "Ayurveda Abhyanga",
    description:
      "Traditional rhythmic oil massage that detoxifies the body and nourishes the skin.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Waves,
    title: "Shirodhara",
    description:
      "Gentle pouring of warm liquids over the forehead to relieve stress and improve sleep.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Footprints,
    title: "Foot Massage",
    description:
      "Reflexology focused treatment to stimulate organ function and reduce fatigue.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Sparkles,
    title: "Herbal Steam Bath",
    description:
      "Detoxifying steam session infused with medicinal leaves and roots.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: Palette,
    title: "Skin & Beauty",
    description:
      "Natural facials and body scrubs using sandalwood, turmeric, and aloe vera.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Gift,
    title: "Wellness Packages",
    description:
      "Comprehensive half-day and full-day retreat packages for total rejuvenation.",
    color: "bg-teal-100 text-teal-600",
    fullWidth: true,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 bg-[#F4F7FE] dark:bg-slate-900/50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Our Signature Treatments
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Discover our range of authentic Ayurvedic therapies designed to
            heal, relax, and rejuvenate your entire being.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white dark:bg-slate-800 rounded-[20px] p-8 shadow-sm hover:shadow-xl transition-all duration-300 group ${
                service.fullWidth
                  ? "md:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-center gap-6"
                  : ""
              }`}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${service.color} ${
                  service.fullWidth ? "w-20 h-20 shrink-0" : ""
                }`}
              >
                <service.icon
                  className={`${service.fullWidth ? "h-10 w-10" : "h-8 w-8"}`}
                />
              </div>

              <div
                className={`${service.fullWidth ? "text-center md:text-left flex-1" : ""}`}
              >
                <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                {service.fullWidth && (
                  <Button
                    variant="outline"
                    className="mt-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50"
                  >
                    View Packages
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
