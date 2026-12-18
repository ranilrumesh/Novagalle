/** Business details shared by the page, the booking messages and the SEO data. */
export const SITE = {
  name: "Nova Galle Wellness",
  url: "https://www.novagalle.com",
  phoneDisplay: "076 620 0370",
  phoneIntl: "+94766200370",
  whatsapp: "94766200370",
  email: "novagallewellness@gmail.com",
  address: {
    street: "26/5 Pettigala Waththa, Cross Road",
    city: "Galle",
    postcode: "80000",
    country: "Sri Lanka",
  },
  hours: { open: 9, close: 22, label: "Daily · 9:00 AM – 10:00 PM" },
  directionsUrl: "https://maps.app.goo.gl/7bHcSc9UK4STJPmY9",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.6866116398273!2d80.2221593!3d6.037671799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x49940686360ff29d%3A0x1011183391f70595!2sNovagalle%20Wellness!5e0!3m2!1sen!2slk!4v1767013335280!5m2!1sen!2slk",
  social: {
    facebook: "https://www.facebook.com/share/1C42rvVqAV/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/novagalle?igsh=M3F6eWE0ZjJicm0w",
  },
};

export const IMAGES = {
  logo: "/assets/novagalle-logo-9sCz3Ow7.png",
  logoFull: "/assets/logo_1-rB6TcC2Q.png",
  lounge: "/assets/spa-treatment-NR7LtUQj.jpeg",
  oils: "/assets/rack-BNJQ6_1y.jpeg",
  buddha: "/assets/stra_cop-DSGJ1Bqi.JPG",
  galle: "/assets/galle-Dy05zzp6.jpg",
};

/** Builds an Unsplash URL at a given width. */
export const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const STOCK = {
  hero: "1544161515-4ab6ce6db874",
  hands: "1519823551278-64ac92734fb1",
  oilsMood: "1556760544-74068565f05c",
  facial: "1570172619644-dfd03ed5d881",
  stones: "1600334089648-b0d9d3028eb2",
  herbs: "1610635366300-29658a5313f5",
  room: "1676536162760-aa58b48d2e89",
};

export const formatLKR = (n) => `LKR ${n.toLocaleString("en-US")}`;

export function whatsappLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
