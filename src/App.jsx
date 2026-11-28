import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Toaster from "./components/Toaster";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode((mode) => !mode);
  };

  return (
    <>
      <Helmet>
        <title>Novagalle Wellness | Luxury Wellness in Galle, Sri Lanka</title>
        <meta
          name="description"
          content="Experience authentic Ayurveda treatments at Novagalle Wellness in Galle. Full body massage, Shirodhara, and herbal steam baths in a serene coastal setting."
        />
      </Helmet>

      <div className={darkMode ? "dark" : ""}>
        <div className="min-h-screen bg-[#F4F7FE] dark:bg-slate-950 text-slate-800 dark:text-white transition-colors duration-300 font-sans">
          <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
          <Hero />
          <About />
          <Services />
          <Pricing />
          <Gallery />
          <Testimonials />
          <Contact />
          <Footer />
          <Toaster />
        </div>
      </div>
    </>
  );
}
