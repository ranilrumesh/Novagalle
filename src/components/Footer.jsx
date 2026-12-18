import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { IMAGES, SITE } from "../data/site";

const LINKS = [
  ["Treatments & prices", "#treatments"],
  ["Treatment finder", "#finder"],
  ["Book a visit", "#book"],
  ["About us", "#about"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-cream-300 bg-cream-200/50 pb-28 pt-16 md:pb-10">
      <div className="container grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="" className="h-12 w-12 rounded-full" loading="lazy" />
            <span className="font-serif text-2xl font-semibold text-forest-900">{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/65">
            Ayurvedic massage and spa treatments in Galle, Sri Lanka. Open daily 9 AM – 10 PM.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              [SITE.social.facebook, Facebook, "Facebook"],
              [SITE.social.instagram, Instagram, "Instagram"],
            ].map(([href, Icon, label]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${SITE.name} on ${label}`}
                className="grid h-10 w-10 place-items-center rounded-full bg-forest-800 text-cream transition-colors hover:bg-gold-500 hover:text-forest-950"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-ink/70 hover:text-forest-700">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Get in touch</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li>
              <a href={`tel:${SITE.phoneIntl}`} className="inline-flex items-center gap-2 hover:text-forest-700">
                <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-forest-700">
                <Mail className="h-4 w-4" /> {SITE.email}
              </a>
            </li>
            <li>
              {SITE.address.street}, {SITE.address.city} {SITE.address.postcode}
            </li>
          </ul>
        </div>
      </div>
      <div className="container mt-12 border-t border-cream-300 pt-6 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} {SITE.name}, Galle, Sri Lanka. All rights reserved.
      </div>
    </footer>
  );
}
