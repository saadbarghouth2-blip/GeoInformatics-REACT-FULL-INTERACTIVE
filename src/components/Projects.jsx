import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBuilding, FaMapMarkedAlt, FaGlobe, FaTree,
  FaBolt, FaChartLine, FaSatellite, FaCube,
  FaArrowRight, FaArrowLeft, FaTimes
} from "react-icons/fa";

/* ================= ALL 16 PROJECTS DATA (UPDATED PATHS) ================= */
const projects = [
  // ================= TRANSPORT =================
  {
    shortTitle: "El-Dabaa Axis",
    title: "Land Use Development – El-Dabaa Axis",
    entity: "Ministry of Transport",
    category: "Transport",
    icon: <FaBuilding />,
    image: "/assets/images/7.png", // تم تعديل المسار
    description: "Enterprise GIS consultancy covering land use planning, spatial models, Web GIS applications, and dashboards. Developed automated workflows to streamline planning processes for national transport corridors.",
    highlights: ["GIS data modeling & schemas", "Topology & QA/QC automation", "Decision support systems"],
  },
  {
    shortTitle: "Kalabsha Axis",
    title: "Land Use Development – Kalabsha Axis",
    entity: "Ministry of Transport",
    category: "Transport",
    icon: <FaMapMarkedAlt />,
    image: "/assets/images/8.png",
    description: "GIS schema design and topology enforcement for planning authorities. Optimized route planning by integrating historical datasets with modern spatial tools.",
    highlights: ["GIS schema development", "Attribute rules automation", "Strategic planning reports"],
  },
  {
    shortTitle: "Qous Axis",
    title: "Land Use Development – Qous Axis",
    entity: "Ministry of Transport",
    category: "Transport",
    icon: <FaGlobe />,
    image: "/assets/images/9.png",
    description: "Pre/post construction land use comparison with field data integration. Assessing infrastructure impact on surrounding urban and rural environments.",
    highlights: ["Land use comparison workflows", "Field data synchronization", "Impact assessment dashboards"],
  },
  {
    shortTitle: "Dahshour Junction",
    title: "Dahshour Southern Junction Development",
    entity: "Ministry of Transport",
    category: "Transport",
    icon: <FaBolt />,
    image: "/assets/images/10.png",
    description: "Traffic analysis, road network optimization, and interactive StoryMaps to facilitate planning and reporting for major southern transport junctions.",
    highlights: ["Traffic flow modeling", "Network optimization", "Survey team training"],
  },
  {
    shortTitle: "Regional Ring Road",
    title: "Regional Ring Road Land Use Study",
    entity: "Ministry of Transport",
    category: "Transport",
    icon: <FaChartLine />,
    image: "/assets/images/11.png",
    description: "Spatial analysis and modular GIS databases supporting planners with high-resolution mapping of land use and future infrastructure expansions.",
    highlights: ["Modular GIS databases", "Spatial analysis reports", "Expansion feasibility studies"],
  },
  {
    shortTitle: "Qena / Luxor Road",
    title: "Qena–Luxor Road Development",
    entity: "Ministry of Transport",
    category: "Transport",
    icon: <FaSatellite />,
    image: "/assets/images/12.png",
    description: "Automated land use analysis tracking infrastructure upgrades using high-res satellite imagery and ESRI ModelBuilder automation.",
    highlights: ["Satellite progress monitoring", "ModelBuilder automation", "Real-time construction tracking"],
  },

  // ================= ENVIRONMENT =================
  {
    shortTitle: "West Upper Egypt",
    title: "West Upper Egypt & Abu Simbel Study",
    entity: "Environmental Compliance Center (KSA)",
    category: "Environment",
    icon: <FaTree />,
    image: "/assets/images/13.png",
    description: "Large-scale environmental monitoring using remote sensing. Analyzing vegetation health, water resource management, and potential environmental risks.",
    highlights: ["Remote sensing monitoring", "Vegetation health index", "Water resource risk models"],
  },
  {
    shortTitle: "Medar Projects",
    title: "Satellite Construction Monitoring",
    entity: "Environmental Compliance Center (KSA)",
    category: "Environment",
    icon: <FaSatellite />,
    image: "/assets/images/14.png",
    description: "Validating construction progress through satellite imagery analysis. Real-time updates and automated reporting for environmental compliance.",
    highlights: ["Change detection analysis", "Compliance reporting", "Site progress validation"],
  },
  {
    shortTitle: "Disposal Sites KSA",
    title: "Disposal Sites & Environmental Planning",
    entity: "Environmental Compliance Center (KSA)",
    category: "Environment",
    icon: <FaTree />,
    image: "/assets/images/15.png",
    description: "Spatial analysis and WMS/WFS services implementation for remediation planning. Tracking disposal sites with interactive spatial dashboards.",
    highlights: ["GeoServer & PostGIS stack", "WMS/WFS data services", "Remediation planning maps"],
  },
  {
    shortTitle: "Remote Sensing KSA",
    title: "Environmental Monitoring – Saudi Arabia",
    entity: "Environmental Compliance Center (KSA)",
    category: "Environment",
    icon: <FaGlobe />,
    image: "/assets/images/16.jpg",
    description: "National monitoring programs analyzing urban expansion and water quality using advanced spatial analytics and proximity modeling.",
    highlights: ["Urban sprawl tracking", "Proximity & density analysis", "National analytics dashboards"],
  },

  // ================= PRIVATE =================
  {
    shortTitle: "Tuwaik Reserve",
    title: "Smart Reserve Monitoring – Tuwaik",
    entity: "Marafi Company",
    category: "Private",
    icon: <FaGlobe />,
    image: "/assets/images/1.png",
    description: "Web GIS platform with AI & IoT integration for real-time wildlife tracking, sensor management, and predictive conservation analytics.",
    highlights: ["IoT sensor integration", "Real-time wildlife tracking", "AI-driven conservation models"],
  },
  {
    shortTitle: "Oman Marina",
    title: "Marina Site Selection – Oman",
    entity: "Marafi Company",
    category: "Private",
    icon: <FaMapMarkedAlt />,
    image: "/assets/images/2.jpg",
    description: "GIS-based suitability analysis for infrastructure planning and marina development projects along the Omani coast.",
    highlights: ["Suitability modeling", "QA/QC field applications", "Coastal infrastructure planning"],
  },
  {
    shortTitle: "Golden Beach 3D",
    title: "3D Masterplan – Golden Beach Village",
    entity: "Golden Beach Village",
    category: "Private",
    icon: <FaCube />,
    image: "/assets/images/3.png",
    description: "3D GIS terrain analysis and visualization of development scenarios for luxury resort master planning.",
    highlights: ["3D GIS Modeling", "Topographic analysis", "Visual development simulations"],
  },

  // ================= NUCA =================
  {
    shortTitle: "New Obour City",
    title: "Utility Networks GIS – New Obour City",
    entity: "NUCA",
    category: "NUCA",
    icon: <FaChartLine />,
    image: "/assets/images/4.png",
    description: "Enterprise GIS solution managing complex utility networks across 23 sectors with integrated mobile apps and QA automation.",
    highlights: ["Enterprise Network Database", "Mobile field workflows", "Automated QA/QC reporting"],
  },
  {
    shortTitle: "New Suez City",
    title: "Utility Networks GIS – New Suez City",
    entity: "NUCA",
    category: "NUCA",
    icon: <FaChartLine />,
    image: "/assets/images/5.png",
    description: "GIS schema design with real-time dashboards for city-wide utility monitoring and urban decision-making.",
    highlights: ["Smart Utility Schema", "Real-time monitoring feeds", "Urban growth dashboards"],
  },
  {
    shortTitle: "15th of May City",
    title: "Utility Networks GIS – 15th of May City",
    entity: "NUCA",
    category: "NUCA",
    icon: <FaChartLine />,
    image: "/assets/images/6.png",
    description: "Python automation for unified utility networks across 37 sectors. Spearheading digital transformation for urban infrastructure.",
    highlights: ["Advanced Python scripting", "Unified utility network", "Sector-based digital transformation"],
  },
];

export default function Projects() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Transport", "Environment", "Private", "NUCA"];
  const filteredProjects = projects.filter(p => filter === "All" || p.category === filter);

  // Navigation within modal
  const handleNext = () => {
    const currentIndex = projects.findIndex((p) => p.shortTitle === active.shortTitle);
    setActive(projects[(currentIndex + 1) % projects.length]);
  };

  const handlePrev = () => {
    const currentIndex = projects.findIndex((p) => p.shortTitle === active.shortTitle);
    setActive(projects[(currentIndex - 1 + projects.length) % projects.length]);
  };

  return (
    <section className="bg-slate-50 dark:bg-[#030712] py-32 transition-colors duration-700 overflow-hidden relative">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* MODERN PROFESSIONAL HEADER */}
        <div className="text-center mb-24 relative z-10 max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Strategic Engineering Portfolio
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight"
          >
            Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Spatial Intelligence</span> <br className="hidden md:block" /> 
            at National Scale
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed"
          >
            From high-speed transport corridors to smart city utility networks, we provide 
            <span className="text-slate-900 dark:text-slate-200 font-semibold"> enterprise GIS solutions </span> 
            that empower government entities and private leaders across the Middle East.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 ${
                filter === cat 
                ? "bg-blue-600 text-white shadow-xl shadow-blue-600/30 scale-105" 
                : "bg-white dark:bg-slate-900 text-slate-500 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                layout
                key={p.shortTitle}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -12 }}
                onClick={() => setActive(p)}
                className="group relative bg-white dark:bg-slate-900 rounded-[3.5rem] overflow-hidden cursor-pointer border border-slate-100 dark:border-slate-800 shadow-2xl"
              >
                <div className="h-[380px] relative overflow-hidden">
                  <img src={p.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={p.shortTitle} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-90" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-8 left-8 w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[1.5rem] flex items-center justify-center text-white text-3xl shadow-2xl group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-500">
                    {p.icon}
                  </div>
                </div>
                
                <div className="p-12 relative">
                  <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">{p.entity}</span>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">{p.shortTitle}</h3>
                  <p className="text-slate-500 dark:text-slate-400 line-clamp-2 text-lg mb-8 leading-relaxed">{p.description}</p>
                  
                  <div className="flex items-center gap-3 font-black text-xs uppercase tracking-widest text-slate-900 dark:text-white group-hover:gap-5 transition-all">
                    Explore Case Study <FaArrowRight className="text-blue-600" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pro Modal System */}
        <AnimatePresence>
          {active && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setActive(null)}
                className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl"
              />
              
              <motion.div 
                initial={{ y: 100, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 100, opacity: 0, scale: 0.95 }}
                className="relative bg-white dark:bg-slate-900 w-full max-w-7xl h-full max-h-[90vh] rounded-[4rem] overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-blue-500/10"
              >
                {/* Close Button */}
                <button 
                  onClick={() => setActive(null)} 
                  className="absolute top-8 right-8 z-[110] w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-xl"
                >
                  <FaTimes size={22} />
                </button>

                {/* Left Side: Hero Image & Overlay */}
                <div className="md:w-1/2 relative min-h-[400px] md:min-h-full">
                  <img src={active.image} className="absolute inset-0 w-full h-full object-cover" alt={active.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-12 flex flex-col justify-end">
                    <motion.div 
                      key={active.shortTitle + 'icon'}
                      initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="text-blue-500 text-6xl mb-8"
                    >
                      {active.icon}
                    </motion.div>
                    <motion.h2 
                      key={active.title}
                      initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                      className="text-4xl md:text-5xl font-black text-white leading-tight mb-4"
                    >
                      {active.title}
                    </motion.h2>
                    <p className="text-white/60 font-bold uppercase tracking-[0.2em] text-sm">{active.entity}</p>
                  </div>
                </div>

                {/* Right Side: Content Details */}
                <div className="md:w-1/2 p-12 md:p-20 overflow-y-auto bg-white dark:bg-slate-900">
                  <div className="mb-12">
                    <h4 className="text-blue-600 font-black uppercase text-xs tracking-[0.3em] mb-6">Strategic Overview</h4>
                    <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {active.description}
                    </p>
                  </div>

                  <div className="mb-16">
                    <h4 className="text-blue-600 font-black uppercase text-xs tracking-[0.3em] mb-8">Technical Highlights</h4>
                    <div className="grid gap-5">
                      {active.highlights.map((h, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ x: 20, opacity: 0 }} 
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-5 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 group hover:border-blue-500/30 transition-colors"
                        >
                          <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                          <span className="font-bold text-slate-700 dark:text-slate-200 text-lg">{h}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Modal Navigation Footer */}
                  <div className="flex items-center justify-between pt-12 border-t border-slate-100 dark:border-slate-800">
                    <button onClick={handlePrev} className="flex items-center gap-4 font-black text-sm uppercase tracking-widest hover:text-blue-600 transition-all group">
                      <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" /> Previous
                    </button>
                    <button onClick={handleNext} className="flex items-center gap-4 font-black text-sm uppercase tracking-widest hover:text-blue-600 transition-all group">
                      Next Project <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}