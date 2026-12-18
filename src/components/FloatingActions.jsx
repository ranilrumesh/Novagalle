import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SITE, formatLKR, whatsappLink } from "../data/site";
import { useBooking } from "../context/BookingContext";

export default function FloatingActions() {
  const { count, total } = useBooking();
  const [show, setShow] = useState(false);
  const [bookVisible, setBookVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const book = document.getElementById("book");
    const io = book
      ? new IntersectionObserver(([e]) => setBookVisible(e.isIntersecting), { threshold: 0.15 })
      : null;
    if (book) io.observe(book);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const showBar = count > 0 && !bookVisible;

  return (
    <>
      <AnimatePresence>
        {showBar && (
          <motion.a
            href="#book"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-md items-center justify-between gap-4 rounded-full bg-forest-900 py-2 pl-6 pr-2 text-cream shadow-2xl ring-1 ring-gold-400/40 md:bottom-6"
          >
            <span className="text-sm">
              <span className="font-bold">{count}</span> {count === 1 ? "treatment" : "treatments"} ·{" "}
              <span className="font-bold text-gold-300">{formatLKR(total)}</span>
            </span>
            <span className="btn-gold px-4 py-2">
              Review <ArrowRight className="h-4 w-4" />
            </span>
          </motion.a>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show && !showBar && (
          <motion.a
            href={whatsappLink(`Hello ${SITE.name}, I would like to book an appointment.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
            <MessageCircle className="relative h-7 w-7" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
