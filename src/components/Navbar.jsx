import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { IMAGES } from "../data/site";
import { useBooking } from "../context/BookingContext";

const NAV_LINKS = [
  { name: "Treatments", href: "#treatments" },
  { name: "Find Yours", href: "#finder" },
  { name: "About", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-cream/90 py-3 shadow-soft backdrop-blur-lg" : "bg-transparent py-5"
      }`}
    >
      <nav className="container flex items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-3" aria-label="Nova Galle Wellness, home">
          <img
            src={IMAGES.logo}
            alt=""
            width="44"
            height="44"
            className="h-11 w-11 rounded-full ring-1 ring-gold-400/60"
          />
          <span className="leading-none">
            <span
              className={`block font-serif text-xl font-semibold tracking-wide transition-colors ${solid ? "text-forest-900" : "text-cream"}`}
            >
              Nova Galle
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.35em] text-gold-500">
              Wellness
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all hover:after:w-full ${
                  solid ? "text-forest-900 hover:text-forest-600" : "text-cream/90 hover:text-cream"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#book" className="btn-gold relative hidden sm:inline-flex">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Book Now
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-forest-800 px-1 text-[11px] text-cream ring-2 ring-cream">
                {count}
              </span>
            )}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`rounded-full p-2 lg:hidden ${solid ? "text-forest-900" : "text-cream"}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-cream lg:hidden"
          >
            <ul className="container flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-cream-300 py-4 font-serif text-2xl text-forest-900"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
              <li className="pt-6">
                <a href="#book" onClick={() => setOpen(false)} className="btn-gold w-full py-4">
                  Book Now {count > 0 && `(${count})`}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
