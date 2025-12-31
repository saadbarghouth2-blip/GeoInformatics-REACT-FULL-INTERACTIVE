import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram,
  FaGlobe, FaArrowUpRightFromSquare, FaCircle, FaLayerGroup,
  FaEnvelope, FaLocationDot
} from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const emailAddress = "Hr@geoinformatics-for-information-systems.com";
  const googleMapsLink = "https://goo.gl/maps/xyz"; // ضع الرابط الفعلي هنا

  return (
    <footer className="relative bg-white dark:bg-[#02040a] text-slate-700 dark:text-slate-500 transition-all duration-700 font-sans border-t border-slate-200 dark:border-white/[0.03]">
      
      {/* 1. TOP CTA - وضوح عالي في اللايت مود */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative -mt-20 group">
          {/* خلفية زرقاء خفيفة جداً في اللايت مود لتمييز الـ CTA */}
          <div className="absolute inset-0 bg-blue-600 blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity duration-500 rounded-[3rem]" />
          
          <div className="relative rounded-[3rem] bg-white dark:bg-[#0d1117]/90 border border-slate-200 dark:border-white/[0.08] p-12 md:p-16 backdrop-blur-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row justify-between items-center gap-12">
            
            <div className="max-w-xl text-center lg:text-left">
              <h3 className="text-4xl md:text-5xl font-black text-slate-950 dark:text-white tracking-tighter leading-none mb-6">
                READY TO SCALE YOUR <br /> 
                <span className="text-blue-600 uppercase italic">Spatial Intelligence?</span>
              </h3>
              <p className="text-lg font-bold text-slate-600 dark:text-slate-400">
                Join 500+ organizations leveraging our enterprise-grade GIS ecosystem.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-blue-500/20 active:scale-95"
              >
                Contact Sales
              </button>
              <div className="flex bg-slate-100 dark:bg-white/[0.03] p-1.5 rounded-2xl border border-slate-200 dark:border-white/[0.08]">
                <input 
                  type="email" 
                  placeholder="Business email" 
                  className="bg-transparent border-none outline-none px-6 py-4 text-slate-950 dark:text-white text-sm w-full lg:w-56 placeholder:text-slate-400 font-black"
                />
                <button className="p-4 bg-white dark:bg-white/10 text-slate-950 dark:text-white rounded-xl shadow-sm hover:bg-blue-600 hover:text-white transition-all">
                  <FaArrowUpRightFromSquare size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAV */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-16 lg:gap-8">
          
          <div className="col-span-2 lg:col-span-4 space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/30">
                   <FaLayerGroup className="text-white text-2xl" />
                </div>
                <span className="text-2xl font-black text-slate-950 dark:text-white tracking-tighter uppercase">
                  GeoInformatics
                </span>
              </div>
              <p className="text-base leading-relaxed max-w-sm font-bold text-slate-600 dark:text-slate-400">
                The world’s most advanced geospatial platform. Precision-engineered for infrastructure and smart governance.
              </p>
            </div>
            
            <div className="flex gap-4">
              <SocialIcon icon={<FaLinkedinIn />} />
              <SocialIcon icon={<FaXTwitter />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaFacebookF />} />
            </div>
          </div>

          <div className="col-span-2 lg:col-span-2 lg:ml-auto">
            <FooterColumn title="Platform">
              <FooterLink onClick={() => scrollToSection('services')}>Enterprise SDI</FooterLink>
              <FooterLink onClick={() => scrollToSection('training')}>Web GIS</FooterLink>
              <FooterLink href="#">GeoAI Analytics</FooterLink>
            </FooterColumn>
          </div>

          <div className="col-span-2 lg:col-span-2">
            <FooterColumn title="Resources">
              <FooterLink href="/team">Our Team</FooterLink>
              <FooterLink href="/testimonials">Testimonials</FooterLink>
              <FooterLink href="/partners">Partners</FooterLink>
              <FooterLink href="/faq">FAQ</FooterLink>
            </FooterColumn>
          </div>

          <div className="col-span-2 lg:col-span-4">
            <FooterColumn title="Connect & Location">
              <div className="space-y-4">
                {/* كارت اللوكيشن - واضح جداً في اللايت مود */}
                <motion.a 
                  href={googleMapsLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="block group"
                >
                  <div className="p-6 rounded-[2.5rem] bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] group-hover:border-blue-600 group-hover:bg-white transition-all shadow-sm group-hover:shadow-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <FaLocationDot size={14} />
                      </div>
                      <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Headquarters</span>
                    </div>
                    <span className="block text-sm font-black text-slate-950 dark:text-slate-200 uppercase leading-tight group-hover:text-blue-600 transition-colors">
                      Giza, Cairo, Egypt
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 mt-2 block uppercase tracking-tighter">Click to open Google Maps →</span>
                  </div>
                </motion.a>

                <a 
                  href={`mailto:${emailAddress}`} 
                  className="flex flex-col gap-2 p-4 rounded-[1.5rem] hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group"
                >
                  <span className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-600">Email Inquiry</span>
                  <div className="flex items-center gap-2 text-[13px] font-black text-slate-950 dark:text-blue-500 break-all underline underline-offset-8 decoration-slate-200 dark:decoration-blue-500/20 group-hover:text-blue-600 transition-colors">
                    <FaEnvelope size={14} className="text-blue-600" />
                    {emailAddress}
                  </div>
                </a>
              </div>
            </FooterColumn>
          </div>
        </div>
      </div>

      {/* 3. BASEMENT */}
      <div className="border-t border-slate-200 dark:border-white/[0.05] py-12 bg-slate-50/50 dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 cursor-pointer transition-colors">
              <FaGlobe size={14} />
              <span>International (EN)</span>
            </div>
            
            <div className="flex items-center gap-3 px-5 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-sm">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }}>
                <FaCircle className="text-emerald-500 text-[8px]" />
              </motion.div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-slate-400">Systems Active</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-700">
            <BottomLink href="#">Privacy</BottomLink>
            <BottomLink href="#">Terms</BottomLink>
            <BottomLink href="#">Cookies</BottomLink>
          </div>

          <div className="text-[10px] font-black text-slate-950 dark:text-slate-800 uppercase tracking-widest">
            © {currentYear} GEOINFORMATICS.
          </div>
        </div>
      </div>
    </footer>
  );
}

// Sub-components as they are with slight light-mode fixes
function FooterColumn({ title, children }) {
  return (
    <div className="space-y-8">
      <h4 className="text-[11px] font-black text-slate-950 dark:text-white uppercase tracking-[0.4em] border-b border-slate-100 dark:border-white/[0.03] pb-4">
        {title}
      </h4>
      <ul className="space-y-4">{children}</ul>
    </div>
  );
}

function FooterLink({ children, href = "#", onClick }) {
  // If onClick is provided, use a button, otherwise use Link for internal routes or <a> for external
  const isInternalLink = href && href.startsWith("/") && !href.startsWith("http");
  
  if (onClick) {
    return (
      <li>
        <motion.button
          onClick={onClick}
          whileHover={{ x: 5, color: "#2563eb" }}
          className="text-[13px] font-black cursor-pointer text-slate-500 hover:text-blue-600 transition-all block no-underline w-full text-left"
        >
          {children}
        </motion.button>
      </li>
    );
  }
  
  if (isInternalLink) {
    return (
      <li>
        <Link to={href}>
          <motion.span
            whileHover={{ x: 5, color: "#2563eb" }}
            className="text-[13px] font-black cursor-pointer text-slate-500 hover:text-blue-600 transition-all block no-underline"
          >
            {children}
          </motion.span>
        </Link>
      </li>
    );
  }
  
  return (
    <li>
      <motion.a 
        href={href}
        whileHover={{ x: 5, color: "#2563eb" }}
        className="text-[13px] font-black cursor-pointer text-slate-500 hover:text-blue-600 transition-all block no-underline"
      >
        {children}
      </motion.a>
    </li>
  );
}

function BottomLink({ children, href = "#" }) {
  return (
    <a href={href} className="cursor-pointer hover:text-blue-600 transition-all no-underline">
      {children}
    </a>
  );
}

function SocialIcon({ icon, href = "#" }) {
  return (
    <motion.a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5, scale: 1.1, backgroundColor: "#2563eb", color: "#fff" }}
      className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400 shadow-sm transition-all duration-300 cursor-pointer"
    >
      {React.cloneElement(icon, { size: 18 })}
    </motion.a>
  );
}