import { Facebook, Instagram, Twitter } from "lucide-react";

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/share/1C42rvVqAV/?mibextid=wwXIfr",
    label: "Facebook",
    icon: Facebook,
  },
  {
    href: "https://www.instagram.com/novagalle?igsh=M3F6eWE0ZjJicm0w",
    label: "Instagram",
    icon: Instagram,
  },
  { href: "#", label: "Twitter", icon: Twitter },
];

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Novagalle Wellness
            </span>
            <p className="text-slate-500 mt-2 text-sm">
              Luxury Ayurvedic Wellness in Galle.
            </p>
          </div>

          <div className="flex gap-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-emerald-100 hover:text-emerald-600 transition-colors"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>© 2025 Novagalle Wellness. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-emerald-600">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-emerald-600">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
