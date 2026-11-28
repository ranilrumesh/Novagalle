import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { DIRECTIONS_URL } from "../lib/links";

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    title: "Address",
    value: "26/5 Pettigala Waththa, Cross Road, Galle 80000, Sri Lanka",
  },
  { icon: Phone, title: "Phone", value: "+94 76 620 0370" },
  { icon: Mail, title: "Email", value: "info@novagalle.com" },
  { icon: Clock, title: "Open Hours", value: "Daily: 9:00 AM - 10:00 PM" },
];

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.6866116398273!2d80.2221593!3d6.037671799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x49940686360ff29d%3A0x1011183391f70595!2sNovagalle%20Wellness!5e0!3m2!1sen!2slk!4v1767013335280!5m2!1sen!2slk";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 rounded-[30px] overflow-hidden bg-[#F4F7FE] dark:bg-slate-900 p-8 md:p-12">
          <div>
            <span className="text-emerald-600 font-bold uppercase tracking-wide text-sm">
              Visit Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-800 dark:text-white">
              Finding Serenity is Easy
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              We are located just 5 minutes from the Galle Fort, overlooking
              the beautiful Indian Ocean.
            </p>

            <div className="space-y-6">
              {CONTACT_DETAILS.map((detail) => (
                <div key={detail.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                    <detail.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white">
                      {detail.title}
                    </h4>
                    <p className="text-sm text-slate-500">{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button
                onClick={() => window.open(DIRECTIONS_URL, "_blank")}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 py-6"
              >
                Get Directions
              </Button>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto rounded-[24px] overflow-hidden shadow-lg relative bg-slate-200">
            <iframe
              src={MAP_SRC}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Galle Map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
