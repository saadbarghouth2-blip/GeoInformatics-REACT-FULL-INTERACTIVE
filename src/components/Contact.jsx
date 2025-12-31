import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowLeft, 
  FaArrowRight, FaTimes, FaPaperPlane, FaCompass 
} from "react-icons/fa";

// استبدال الـ imports بمسارات مباشرة من الـ public folder لضمان الاستقرار
const companyImages = [
  "/assets/images/Screenshot 2025-12-27 032044.jpg",
  "/assets/images/Screenshot 2025-12-27 032102.jpg",
  "/assets/images/Screenshot 2025-12-27 032027.jpg",
  "/assets/images/Screenshot 2025-12-27 031933.jpg"
];

export default function ContactUltraPro() {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [formStatus, setFormStatus] = useState("idle");

  useEffect(() => {
    if (currentIndex !== null) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [currentIndex]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % companyImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + companyImages.length) % companyImages.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("success"), 2000);
  };

  return (
    <section id="contact" className="py-32 bg-white dark:bg-[#030712] transition-colors duration-500 relative overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] dark:opacity-[0.05]" 
             style={{ backgroundImage: `radial-gradient(#4f46e5 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="absolute top-10 left-10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <span className="text-indigo-600 dark:text-indigo-400 font-black text-xs uppercase tracking-[0.4em] mb-4 block">Get In Touch</span>
            <h2 className="text-5xl md:text-7xl font-black mb-8 text-slate-950 dark:text-white tracking-tighter leading-tight">
              Let's Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">Future</span> Together
            </h2>
            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-400 leading-relaxed font-bold opacity-90 italic">
              "Have a complex GIS challenge? Our engineering team is ready to deploy global solutions."
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Contact Information Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-slate-50 dark:bg-slate-900/50 backdrop-blur-xl p-10 rounded-[3rem] shadow-xl border border-slate-200 dark:border-slate-800 space-y-10">
              
              <div className="grid gap-8">
                <ContactItem 
                  icon={<FaMapMarkerAlt className="text-red-500" />} 
                  title="Global Headquarters" 
                  content="Cairo, Digital District, Block 42"
                  link="#"
                />
                <ContactItem 
                  icon={<FaPhoneAlt className="text-green-600" />} 
                  title="Direct Engineering Line" 
                  content="+20 10 2154 1144"
                />
                <ContactItem 
                  icon={<FaEnvelope className="text-blue-600" />} 
                  title="Enterprise Inquiries" 
                  content="solutions@geoinformatics.com"
                  link="mailto:solutions@geoinformatics.com"
                />
              </div>

              {/* Map & Gallery Integration */}
              <div className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl h-[400px] border border-slate-200 dark:border-slate-700">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.123456789!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAyJzQwLjAiTiAzMcKwMTQnMDguNSJF!5e0!3m2!1sen!2seg!4v1625000000000!5m2!1sen!2seg"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  className="grayscale-[0.2] contrast-[1.1] dark:invert-[0.9] dark:hue-rotate-180 transition-all duration-700 group-hover:grayscale-0"
                />
                
                {/* Thumbnails Overlay */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-4">
                  {companyImages.map((src, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -5, scale: 1.05 }}
                      onClick={() => setCurrentIndex(idx)}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-2xl border-4 border-white dark:border-slate-800 overflow-hidden cursor-pointer shadow-2xl transition-all"
                    >
                      <img src={src} className="w-full h-full object-cover" alt="Preview" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Advanced Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <form 
              onSubmit={handleSubmit}
              className="bg-white dark:bg-slate-900/40 backdrop-blur-xl p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 space-y-8"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <FormInput label="Full Name" placeholder="John Doe" type="text" />
                <FormInput label="Email Address" placeholder="john@example.com" type="email" />
              </div>
              <FormInput label="Project Subject" placeholder="GIS Infrastructure Development" type="text" />
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 ml-2">Detailed Brief</label>
                <textarea 
                  rows="5" 
                  placeholder="Describe your spatial requirements..."
                  className="w-full p-6 rounded-[2rem] bg-slate-100 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all dark:text-white text-lg font-medium placeholder:text-slate-400"
                />
              </div>

              <button 
                disabled={formStatus !== "idle"}
                className={`w-full py-6 rounded-[2rem] font-black text-lg uppercase tracking-widest flex items-center justify-center gap-4 transition-all transform active:scale-95
                  ${formStatus === "success" ? "bg-green-600" : "bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/30"} text-white`}
              >
                {formStatus === "idle" && <><FaPaperPlane /> Send Digital Brief</>}
                {formStatus === "sending" && <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />}
                {formStatus === "success" && "Message Transmitted Successfully!"}
              </button>
            </form>
          </motion.div>

        </div>
      </div>

      {/* Lightbox Gallery */}
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/98 backdrop-blur-3xl flex items-center justify-center p-4"
            onClick={() => setCurrentIndex(null)}
          >
            <button className="absolute top-10 right-10 text-white hover:text-red-500 transition-colors p-4 bg-white/10 rounded-full z-[110]"><FaTimes size={25} /></button>
            
            <motion.button 
              whileHover={{ x: -5 }} onClick={prevImage}
              className="absolute left-6 p-5 rounded-full bg-white/5 text-white hover:bg-white/10 transition-all hidden md:block"
            >
              <FaArrowLeft size={25} />
            </motion.button>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={companyImages[currentIndex]} 
                className="w-full h-auto max-h-[80vh] object-contain rounded-[2rem] shadow-2xl border border-white/10" 
                alt="Gallery Large" 
              />
              <p className="mt-8 text-white/60 font-black uppercase tracking-[0.5em] text-sm">
                Project Evidence {currentIndex + 1} / {companyImages.length}
              </p>
            </motion.div>

            <motion.button 
              whileHover={{ x: 5 }} onClick={nextImage}
              className="absolute right-6 p-5 rounded-full bg-white/5 text-white hover:bg-white/10 transition-all hidden md:block"
            >
              <FaArrowRight size={25} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Sub-components remains mostly same, just styled for dark mode
function ContactItem({ icon, title, content, link }) {
  return (
    <div className="flex items-start gap-6 group">
      <div className="p-5 bg-white dark:bg-slate-800 rounded-[1.5rem] text-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-all group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-3">
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-2">{title}</h4>
        {link ? (
          <a href={link} className="text-xl font-black text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            {content}
          </a>
        ) : (
          <p className="text-xl font-black text-slate-900 dark:text-white">{content}</p>
        )}
      </div>
    </div>
  );
}

function FormInput({ label, placeholder, type }) {
  return (
    <div className="space-y-3">
      <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 ml-2">{label}</label>
      <input 
        type={type} 
        placeholder={placeholder}
        className="w-full p-5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all dark:text-white font-bold text-lg placeholder:text-slate-400"
      />
    </div>
  );
}