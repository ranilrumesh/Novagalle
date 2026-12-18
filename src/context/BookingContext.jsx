import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getTreatment } from "../data/treatments";

const BookingContext = createContext(null);
const STORAGE_KEY = "ng-booking-v1";

export function BookingProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Restore the basket after hydration so server and client markup match.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) setItems(saved.filter((i) => getTreatment(i.id)));
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo(() => {
    const keyOf = (id, minutes) => `${id}:${minutes ?? "x"}`;

    const add = (id, minutes, price) =>
      setItems((prev) => {
        const key = keyOf(id, minutes);
        const found = prev.find((i) => i.key === key);
        if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
        return [...prev, { key, id, minutes, price, qty: 1 }];
      });

    const setQty = (key, qty) =>
      setItems((prev) =>
        qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i)),
      );

    const has = (id, minutes) => items.some((i) => i.key === keyOf(id, minutes));

    return {
      items,
      add,
      setQty,
      remove: (key) => setQty(key, 0),
      clear: () => setItems([]),
      has,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
      minutes: items.reduce((n, i) => n + i.qty * (i.minutes || 0), 0),
    };
  }, [items]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
