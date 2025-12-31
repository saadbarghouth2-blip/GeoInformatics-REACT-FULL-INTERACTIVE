import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

// استيراد المكونات
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhyChooseUs from "./components/WhyChooseUs";
import Stats from "./components/Stats";
import Technologies from "./components/Technologies";
import GISInsights from "./components/GISInsights";
import Training from "./components/training/Training";
import ScrollToTop from "./components/ScrollToTop";
import Testimonials from "./components/Testimonials";
import Team from "./components/Team";
import FAQ from "./components/FAQ";
import Partners from "./components/Partners";
import Newsletter from "./components/Newsletter";
import Timeline from "./components/Timeline";
import AnimatedStats from "./components/AnimatedStats";
import InteractiveMap from "./components/InteractiveMap";
import Blog from "./components/Blog";
import ClientLogos from "./components/ClientLogos";
import ServicesShowcase from "./components/ServicesShowcase";

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.style.backgroundColor = "#00050a"; 
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.backgroundColor = "#ffffff";
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#00050a] text-black dark:text-white transition-colors duration-500">
      <Navbar theme={theme} setTheme={setTheme} />
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <ClientLogos />
              <ServicesShowcase />
              <GISInsights />
              <WhyChooseUs />
              <Stats />
              <AnimatedStats />
              <Testimonials />
              <Partners />
              <Newsletter />
            </>
          }
        />

        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/training" element={<Training />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/locations" element={<InteractiveMap />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/Technologies" element={<Technologies />} />
        <Route path="/GISInsights" element={<GISInsights />} />
      </Routes>

      <Footer />
    </div>
  );
}