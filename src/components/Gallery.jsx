import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaExpandAlt, FaTimes, FaLayerGroup, FaInfoCircle, 
  FaArrowRight, FaMicrochip, FaDatabase, FaCompass 
} from "react-icons/fa";

/* ================= FULL DATA: 16 PROJECTS (UPDATED PATHS) ================= */
const galleryData = [
  // --- TRANSPORT ---
  { src: "/assets/images/7.png", title: "El-Dabaa Axis", section: "Transport", description: "Enterprise GIS consultancy covering land use planning, spatial models, and Web GIS.", extra: "Automated workflows for national transport corridors.", tech: "ArcGIS Enterprise" },
  { src: "/assets/images/8.png", title: "Kalabsha Axis", section: "Transport", description: "GIS schema design, topology enforcement, and interactive dashboards.", extra: "Route optimization using historical spatial data.", tech: "Topology Engine" },
  { src: "/assets/images/9.png", title: "Qous Axis", section: "Transport", description: "Pre/post construction land use comparison with integrated field data.", extra: "Impact assessment for surrounding urban environments.", tech: "Field Maps" },
  { src: "/assets/images/10.png", title: "Dahshour Junction", section: "Transport", description: "GIS modeling, dashboards, and survey workflows for transport development.", extra: "Focus on traffic analysis and network optimization.", tech: "Network Analyst" },
  { src: "/assets/images/11.png", title: "Regional Ring Road", section: "Transport", description: "Spatial analysis and modular GIS databases supporting national planners.", extra: "Detailed mapping for future expansion decisions.", tech: "Spatial ETL" },
  { src: "/assets/images/12.png", title: "Qena / Luxor Road", section: "Transport", description: "Automated land use analysis tracking infrastructure upgrades.", extra: "Satellite imagery integration for real-time monitoring.", tech: "ModelBuilder" },
  
  // --- ENVIRONMENT ---
  { src: "/assets/images/13.png", title: "West Upper Egypt", section: "Environment", description: "Large-scale environmental monitoring using RS and GIS dashboards.", extra: "Predictive models for water resource management.", tech: "Remote Sensing" },
  { src: "/assets/images/14.png", title: "Medar Projects", section: "Environment", description: "Satellite imagery analysis validating construction progress.", extra: "Automated reporting for environmental compliance.", tech: "Change Detection" },
  { src: "/assets/images/15.png", title: "Disposal Sites KSA", section: "Environment", description: "Spatial analysis and WMS/WFS services for remediation planning.", extra: "Tracking mitigation strategies via interactive maps.", tech: "GeoServer / PostGIS" },
  { src: "/assets/images/16.jpg", title: "Remote Sensing KSA", section: "Environment", description: "Spatial analytics for national monitoring programs.", extra: "Monitoring urban expansion and natural resources.", tech: "Advanced Analytics" },

  // --- PRIVATE ---
  { src: "/assets/images/1.png", title: "Tuwaik Reserve", section: "Private", description: "Web GIS platforms with AI & IoT for smart reserve management.", extra: "Real-time wildlife tracking and sensor integration.", tech: "IoT / AI Hub" },
  { src: "/assets/images/2.jpg", title: "Oman Marina", section: "Private", description: "GIS-based suitability analysis and infrastructure planning.", extra: "Interactive dashboards for maritime development.", tech: "Suitability Modeler" },
  { src: "/assets/images/3.png", title: "Golden Beach 3D", section: "Private", description: "3D GIS modeling and terrain analysis for master planning.", extra: "Visual simulations for high-end resort development.", tech: "3D Analyst" },

  // --- NUCA ---
  { src: "/assets/images/4.png", title: "New Obour City", section: "NUCA", description: "Enterprise GIS managing utility networks across 23 sectors.", extra: "QA/QC automation for city infrastructure.", tech: "Utility Network" },
  { src: "/assets/images/5.png", title: "New Suez City", section: "NUCA", description: "GIS schema design with real-time dashboards and automation.", extra: "Decision support for smart city planning.", tech: "Smart City Engine" },
  { src: "/assets/images/6.png", title: "15th of May City", section: "NUCA", description: "GIS models for 37 sectors with unified utility networks.", extra: "Python-driven digital transformation workflows.", tech: "Python / ArcPy" },
];

export default function UnifiedPortfolio() {
  const [active, setActive] = useState(null);
  const sections = ["Transport", "Environment", "Private", "NUCA"];

  return (
    <section className="bg-gray-50 dark:bg-[#030712] py-32 transition-colors duration-500 relative overflow-hidden text-gray-900 dark:text-gray-100">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-28">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6 border border-blue-100 dark:border-blue-800"
          >
            <FaCompass className="animate-spin-slow" /> Strategic Project Repository
          </motion.div>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tighter"
          >
            Spatial <span className="text-blue-600 italic">Intelligence</span> Index
          </motion.h2>
          <motion.p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed font-medium italic">
            "A comprehensive catalog of 16 high-impact projects, unified by precision engineering and advanced geospatial technology."
          </motion.p>
        </div>

        {/* PROJECTS LOOP BY SECTION */}
        {sections.map((sec, sIdx) => {
          const sectionImages = galleryData.filter((img) => img.section === sec);
          return (
            <div key={sec} className="mb-32">
              <div className="flex items-center gap-6 mb-12">
                <h3 className="text-3xl font-black uppercase tracking-tight italic flex items-center gap-4">
                    <span className="text-blue-600">#0{sIdx + 1}</span> {sec}
                </h3>
                <div className="h-[1px] flex-1 bg-gray-200 dark:bg-gray-800" />
                <span className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">{sectionImages.length} Deployments</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {sectionImages.map((img, i) => (
                  <motion.div
                    key={img.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setActive(img)}
                    className="group bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-800 shadow-xl flex flex-col h-full transition-all duration-500 hover:shadow-2xl hover:border-blue-500/30"
                  >
                    <div className="aspect-[4/3] overflow-hidden relative bg-gray-200 dark:bg-gray-800">
                      <img
                        src={img.src}
                        alt={img.title}
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/60 transition-all duration-500 flex items-center justify-center">
                         <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                            <span className="px-6 py-3 bg-white text-blue-600 font-black text-xs uppercase tracking-widest rounded-full flex items-center gap-2 shadow-2xl">
                               <FaExpandAlt /> Analysis Specs
                            </span>
                         </div>
                      </div>
                    </div>

                    <div className="p-10 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-blue-600 font-black text-[9px] uppercase tracking-widest px-3 py-1 bg-blue-50 dark:bg-blue-900/50 rounded-lg">
                           {img.tech}
                        </span>
                        <FaLayerGroup className="text-gray-200 dark:text-gray-700" />
                      </div>
                      <h4 className="text-2xl font-black mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                        {img.title}
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-3 leading-relaxed mb-8 font-medium">
                        {img.description}
                      </p>
                      
                      <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                         <span className="text-[9px] font-black uppercase text-gray-400 group-hover:text-blue-600 transition-colors tracking-widest">Enterprise Insight</span>
                         <FaArrowRight className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-2 transition-all" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}

        {/* CINEMATIC MODAL */}
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-gray-950/98 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            >
              <div className="absolute inset-0" onClick={() => setActive(null)} />

              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 50 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-7xl w-full bg-white dark:bg-[#0a0f1a] rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-white/5 h-auto max-h-[90vh]"
              >
                {/* Visual Section */}
                <div className="lg:w-1/2 bg-gray-100 dark:bg-gray-950 p-6 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full" />
                  <img src={active.src} className="max-h-[40vh] lg:max-h-[75vh] rounded-3xl object-contain shadow-[0_30px_60px_rgba(0,0,0,0.3)] z-10" />
                </div>

                {/* Content Section */}
                <div className="lg:w-1/2 p-10 md:p-16 flex flex-col overflow-y-auto">
                  <div className="mb-10">
                    <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Confidential Intelligence Report</span>
                    <h3 className="text-4xl md:text-5xl font-black leading-tight tracking-tighter">{active.title}</h3>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-10 font-medium italic">
                    {active.description}
                  </p>

                  <div className="grid grid-cols-2 gap-5 mb-10">
                    <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800">
                       <FaMicrochip className="text-blue-600 mb-4" size={24} />
                       <h6 className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Stack Architecture</h6>
                       <p className="text-sm font-black">{active.tech}</p>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800">
                       <FaDatabase className="text-blue-600 mb-4" size={24} />
                       <h6 className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Operational Core</h6>
                       <p className="text-sm font-black">{active.section} Systems</p>
                    </div>
                  </div>

                  <div className="p-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] text-white shadow-2xl shadow-blue-600/30 mb-12">
                    <h5 className="flex items-center gap-2 uppercase text-[10px] font-black tracking-widest mb-4 opacity-80">
                       <FaInfoCircle /> Deployment Outcome
                    </h5>
                    <p className="text-base md:text-lg leading-relaxed font-bold">
                      "{active.extra}"
                    </p>
                  </div>

                  <button 
                    onClick={() => setActive(null)}
                    className="w-full py-6 bg-gray-900 dark:bg-blue-600 text-white rounded-3xl font-black text-xs uppercase tracking-[0.3em] hover:shadow-2xl transition-all active:scale-95 shadow-xl"
                  >
                    Terminate Session & Return
                  </button>
                </div>

                <button onClick={() => setActive(null)} className="absolute top-10 right-10 text-gray-400 hover:text-red-500 transition-all p-3 bg-gray-100 dark:bg-gray-800 rounded-full z-[120]">
                  <FaTimes size={20} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}