import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { SITE, whatsappLink } from "../data/site";
import { useOpenStatus } from "../hooks/use-open-status";
import Reveal from "./Reveal";

export default function Contact() {
  const isOpen = useOpenStatus();
  const details = [
    {
      icon: MapPin,
      title: "Address",
      value: `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postcode}, ${SITE.address.country}`,
      href: SITE.directionsUrl,
    },
    { icon: Phone, title: "Phone / WhatsApp", value: SITE.phoneDisplay, href: `tel:${SITE.phoneIntl}` },
    { icon: Mail, title: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Clock, title: "Opening hours", value: SITE.hours.label },
  ];

  return (
    <section id="contact" className="pb-24 md:pb-32">
      <div className="container">
        <Reveal className="grid overflow-hidden rounded-[2.5rem] bg-forest-900 text-cream shadow-soft lg:grid-cols-2">
          <div className="p-8 md:p-14">
            <span className="eyebrow text-gold-300">Visit us</span>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">
              Your calm corner in Galle
            </h2>
            <div className="gold-rule my-6" />
            <address className="not-italic">
              <ul className="space-y-5">
                {details.map((d) => {
                  const Inner = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cream/10 text-gold-300">
                        <d.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-widest text-cream/50">{d.title}</span>
                        <span className="mt-0.5 block font-medium">{d.value}</span>
                        {d.title === "Opening hours" && isOpen !== null && (
                          <span className={`mt-1 block text-xs ${isOpen ? "text-green-300" : "text-cream/50"}`}>
                            {isOpen ? "● Open now" : "● Closed now"}
                          </span>
                        )}
                      </span>
                    </>
                  );
                  return (
                    <li key={d.title}>
                      {d.href ? (
                        <a
                          href={d.href}
                          target={d.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="flex items-start gap-4 hover:text-gold-200"
                        >
                          {Inner}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4">{Inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </address>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <Navigation className="h-4 w-4" /> Get directions
              </a>
              <a
                href={whatsappLink(`Hello ${SITE.name}, I have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-cream"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative min-h-[380px] bg-forest-800">
            <iframe
              src={SITE.mapEmbed}
              title="Map showing Nova Galle Wellness in Galle"
              className="absolute inset-0 h-full w-full grayscale-[30%]"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
