// src/components/GISInsightsUltra.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { 
  FaCity, FaLeaf, FaTruck, FaSeedling, FaBolt, FaChartLine, 
  FaTimes, FaArrowRight, FaMicrochip, FaGlobeAmericas, FaSatellite 
} from "react-icons/fa";

const insights = [
  {
    id: "urban",
    title: "Smart Urban Governance",
    icon: <FaCity />,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1470&q=80",
    color: "#3b82f6",
    tagline: "Building the Cities of Tomorrow",
    shortDesc: "Architecting resilient urban ecosystems using digital twins and spatial AI.",
    longDesc: "Urbanization requires precision. We utilize GIS to create 'Digital Twins' of cities, allowing for real-time monitoring of utility grids, traffic congestion patterns, and land-use efficiency. By integrating IoT sensors with spatial data, we help municipalities reduce energy waste and predict infrastructure fatigue before it happens.",
    stats: { impact: "30% Traffic Reduction", efficiency: "25% Power Saving", tech: "Digital Twins" },
    features: ["BIM-GIS Integration", "3D Solar Potential Mapping", "Underground Utility Detection"]
  },
  {
    id: "environment",
    title: "Environmental Intelligence",
    icon: <FaLeaf />,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1470&q=80",
    color: "#10b981",
    tagline: "Planetary Health Monitoring",
    shortDesc: "Leveraging multi-spectral satellite imagery to combat climate volatility.",
    longDesc: "Our environmental models process terabytes of Sentinel and Landsat data to track deforestation, carbon sequestration, and wetland health. We provide decision-makers with advanced 'Change Detection' algorithms that highlight ecological shifts over decades, enabling proactive conservation rather than reactive patches.",
    stats: { impact: "Real-time Deforestation Alerts", efficiency: "Carbon Credit Auditing", tech: "Remote Sensing" },
    features: ["LULC Classification", "Coastal Erosion Analytics", "Hydrological Modeling"]
  },
  {
    id: "logistics",
    title: "Autonomous Logistics",
    icon: <FaTruck />,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1470&q=80",
    color: "#f59e0b",
    tagline: "Dynamic Supply Chain Flow",
    shortDesc: "Optimizing the global movement of goods through location intelligence.",
    longDesc: "Logistics is a spatial puzzle. By applying Network Analysis and heuristic routing algorithms, we solve complex 'Vehicle Routing Problems' (VRP). Our systems don't just find the shortest path; they find the most fuel-efficient, weather-resilient, and time-accurate routes for global fleets.",
    stats: { impact: "15% Fuel Reduction", efficiency: "99% Delivery Accuracy", tech: "Network Analyst" },
    features: ["Cold-Chain Geofencing", "Dynamic Rerouting", "Warehouse Proximity Analysis"]
  },
  {
    id: "agriculture",
    title: "Precision Bio-Systems",
    icon: <FaSeedling />,
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1470&q=80",
    color: "#059669",
    tagline: "Data-Driven Food Security",
    shortDesc: "Maximizing agricultural ROI through multispectral crop analysis.",
    longDesc: "We bring GIS to the field. Using NDVI (Normalized Difference Vegetation Index) and thermal imagery, we identify crop stress before it's visible to the human eye. This allows for 'Variable Rate Application' (VRA) of water and fertilizers, drastically reducing chemical runoff and increasing harvest yields per hectare.",
    stats: { impact: "40% Less Fertilizer", efficiency: "20% Yield Increase", tech: "Precision Ag" },
    features: ["Soil Salinity Mapping", "Pest Outbreak Prediction", "Automated Irrigation GIS"]
  },
  {
    id: "emergency",
    title: "Mission Critical Response",
    icon: <FaBolt />,
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1470&q=80",
    color: "#ef4444",
    tagline: "Spatial Crisis Coordination",
    shortDesc: "Saving lives through rapid hazard mapping and situational awareness.",
    longDesc: "When disaster strikes, spatial data is the most valuable currency. Our platforms provide a 'Common Operational Picture' (COP) that syncs ground teams with satellite updates. From modeling flood inundation zones to calculating the fastest evacuation routes in burning forests, we provide the tech that protects lives.",
    stats: { impact: "Fastest Response Time", efficiency: "Risk Zone Prediction", tech: "Hazus-MH" },
    features: ["Evacuation Modeling", "Live Fire Tracking", "Damage Proxy Maps"]
  },
  {
    id: "strategy",
    title: "Location Analytics",
    icon: <FaChartLine />,
    image: "https://cdn.prod.website-files.com/661d3eb71206816721de681d/661d3eb71206816721de827d_How-to-Master-Retail-Location-Analysis-Using-Location-Data.png",
    color: "#6366f1",
    tagline: "Spatial Business Intelligence",
    shortDesc: "Unlocking market potential through demographic spatial modeling.",
    longDesc: "We transform 'Where' into 'Why'. By overlaying psychographic data with drive-time polygons and competitor heatmaps, we help retail giants and developers identify high-yield locations. Our spatial regression models predict revenue based on foot traffic, accessibility, and neighborhood growth trends.",
    stats: { impact: "High-Confidence ROI", efficiency: "Market Gap Analysis", tech: "Business Analyst" },
    features: ["Cannibalization Analysis", "Huff Model Processing", "Site Selection AI"]
  }
];

export default function GISInsightsUltra() {
  const [selectedId, setSelectedId] = useState(null);
  const activeInsight = insights.find((i) => i.id === selectedId);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="py-32 bg-slate-50 dark:bg-[#020617] transition-colors duration-700 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 dark:opacity-40">
        <div className="absolute top-[10%] left-[-5%] w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-96 h-96 bg-emerald-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1500px] mx-auto px-6 relative z-10">
        {/* Header with Animation */}
        <div className="mb-24 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} className="flex justify-center mb-6">
            <span className="px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.3em] border border-blue-200 dark:border-blue-800">
              The Spatial Revolution
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8"
          >
            GIS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500">Remote Sensing</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }}
            className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Moving beyond simple maps into a world of multidimensional spatial intelligence, where every pixel tells a story of efficiency, safety, and growth.
          </motion.p>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {insights.map((item, index) => (
            <motion.div
              layoutId={`card-${item.id}`}
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -15, scale: 1.02 }}
              onClick={() => setSelectedId(item.id)}
              className="group cursor-pointer bg-white dark:bg-slate-900/50 backdrop-blur-md rounded-[3rem] p-5 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all shadow-2xl shadow-slate-200/50 dark:shadow-none"
            >
              <div className="relative h-72 rounded-[2.5rem] overflow-hidden mb-8">
                <motion.img 
                  src={item.image} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-80" />
                <div className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 text-white text-2xl group-hover:bg-blue-600 transition-colors">
                  {item.icon}
                </div>
                <div className="absolute bottom-8 left-8">
                  <p className="text-blue-400 font-black text-xs uppercase tracking-widest mb-2">{item.tagline}</p>
                  <h3 className="text-3xl font-black text-white tracking-tighter">{item.title}</h3>
                </div>
              </div>
              <div className="px-4 pb-4">
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6 line-clamp-3">
                  {item.shortDesc}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-black text-sm uppercase">
                    Deep Insight <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </div>
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700" />)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Immersive Modal */}
        <AnimatePresence>
          {selectedId && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl"
              />
              
              <motion.div 
                layoutId={`card-${selectedId}`}
                className="relative bg-white dark:bg-slate-900 w-full max-w-6xl max-h-[90vh] rounded-[4rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row"
              >
                <button onClick={() => setSelectedId(null)} className="absolute top-8 right-8 z-50 p-4 bg-slate-100 dark:bg-slate-800 hover:bg-red-500 hover:text-white rounded-full transition-all">
                  <FaTimes size={20} />
                </button>

                {/* Left Side: Visuals */}
                <div className="lg:w-5/12 h-64 lg:h-auto relative group">
                  <img src={activeInsight.image} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 to-transparent" />
                  <div className="absolute bottom-12 left-12 right-12">
                    <div className="flex gap-4 mb-6">
                       {Object.values(activeInsight.stats).map((stat, i) => (
                         <div key={i} className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 text-[10px] text-white font-bold uppercase tracking-widest">
                           {stat}
                         </div>
                       ))}
                    </div>
                    <h2 className="text-5xl font-black text-white leading-none tracking-tighter uppercase">
                      {activeInsight.title.split(' ')[0]} <br/>
                      <span className="text-blue-500">{activeInsight.title.split(' ').slice(1).join(' ')}</span>
                    </h2>
                  </div>
                </div>

                {/* Right Side: Data */}
                <div className="lg:w-7/12 p-10 lg:p-16 overflow-y-auto">
                  <div className="flex items-center gap-4 mb-10">
                    <FaSatellite className="text-4xl text-blue-600 animate-pulse" />
                    <div>
                      <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.4em]">Core Methodology</p>
                      <h4 className="text-xl font-black dark:text-white uppercase tracking-tighter">Spatial Engine Protocol</h4>
                    </div>
                  </div>

                  <p className="text-2xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-12 border-l-8 border-blue-600 pl-8">
                    {activeInsight.longDesc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {activeInsight.features.map((feat, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                        key={i} className="flex items-center gap-4 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 group/item hover:border-blue-500 transition-colors"
                      >
                        <FaMicrochip className="text-blue-600 group-hover/item:rotate-180 transition-transform duration-500" />
                        <span className="font-black text-sm dark:text-slate-200 uppercase tracking-tight">{feat}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-600/40 transition-all active:scale-95 flex items-center justify-center gap-3">
                      Request Technical Demo <FaGlobeAmericas />
                    </button>
                    <button className="px-10 py-6 border-2 border-slate-200 dark:border-slate-700 dark:text-white rounded-[2rem] font-black hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                      Case Studies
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