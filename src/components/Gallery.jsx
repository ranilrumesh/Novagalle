import { motion } from "framer-motion";

const GALLERY_ITEMS = [
  {
    alt: "Main Spa Pool",
    src: "/assets/logo_1-rB6TcC2Q.png",
    className: "col-span-2 row-span-2 rounded-[24px] overflow-hidden shadow-lg",
  },
  {
    alt: "Herbal Oil",
    src: "/assets/stra_cop-DSGJ1Bqi.JPG",
    className: "col-span-1 row-span-1 rounded-[24px] overflow-hidden shadow-lg",
  },
  {
    alt: "Treatment Room",
    src: "/assets/rack-BNJQ6_1y.jpeg",
    className: "col-span-1 row-span-2 rounded-[24px] overflow-hidden shadow-lg",
  },
  {
    alt: "Flowers",
    src: "https://images.unsplash.com/photo-1647284635974-f651ce300a7a",
    className: "col-span-1 row-span-1 rounded-[24px] overflow-hidden shadow-lg",
  },
  {
    alt: "galle",
    src: "/assets/galle-Dy05zzp6.jpg",
    className: "col-span-2 row-span-1 rounded-[24px] overflow-hidden shadow-lg",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-20 bg-[#F4F7FE] dark:bg-slate-900/50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Our Sanctuary
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Glimpses of tranquility at SereneWave
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className={item.className}
            >
              <img
                alt={item.alt}
                className="w-full h-full object-cover"
                src={item.src}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
