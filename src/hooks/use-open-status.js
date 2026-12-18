import { useEffect, useState } from "react";
import { SITE } from "../data/site";

/** Returns whether the spa is open right now in Sri Lanka time (null until mounted). */
export function useOpenStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const check = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Colombo",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour").value);
      const m = Number(parts.find((p) => p.type === "minute").value);
      const now = h + m / 60;
      setStatus(now >= SITE.hours.open && now < SITE.hours.close);
    };
    check();
    const t = setInterval(check, 60_000);
    return () => clearInterval(t);
  }, []);

  return status;
}
