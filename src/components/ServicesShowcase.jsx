import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  FaGlobeAmericas, 
  FaDatabase, 
  FaChartBar, 
  FaArrowRight, 
  FaSatellite, 
  FaDraftingCompass, 
  FaCube 
} from "react-icons/fa";

const services = [
  { 
    id: "enterprise-gis", 
    title: "Enterprise GIS Solutions", 
    icon: <FaGlobeAmericas />, 
    color: "from-blue-600 to-cyan-500", 
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    description: "We build integrated geospatial infrastructures for organizations, enabling massive spatial data management and connecting departments through a unified platform that supports location-based decision making.", 
    features: ["ArcGIS Enterprise", "System Architecture", "Cloud Deployment"] 
  },
  { 
    id: "remote-sensing", 
    title: "Remote Sensing & AI", 
    icon: <FaSatellite />, 
    color: "from-indigo-600 to-purple-500", 
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    description: "Leverage advanced remote sensing and AI to analyze satellite imagery, monitor environmental changes, and perform high-precision automated feature extraction and land cover classification.", 
    features: ["Satellite Imagery Analysis", "AI Feature Extraction", "Change Detection"] 
  },
  { 
    id: "drone-mapping", 
    title: "Precision Drone Mapping", 
    icon: <FaDraftingCompass />, 
    color: "from-green-600 to-emerald-500", 
    img: "https://images.unsplash.com/photo-1473960104372-8af718d7c20f?auto=format&fit=crop&q=80&w=1000",
    description: "Centimeter-level accuracy aerial surveying services. Ideal for engineering projects, volumetric calculations, and generating high-fidelity 3D photogrammetry models.", 
    features: ["Topographic Surveys", "3D Photogrammetry", "RTK Accuracy"] 
  },
  { 
    id: "digital-twins", 
    title: "3D Digital Twins", 
    icon: <FaCube />, 
    color: "from-orange-600 to-red-500", 
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
    description: "Creating smart digital twins for cities and facilities by integrating GIS data with BIM models, allowing reality simulation and asset management in an interactive 3D environment.", 
    features: ["Smart City Models", "BIM Integration", "Real-time Simulation"] 
  },
  { 
    id: "data-engineering", 
    title: "Spatial Data Engineering", 
    icon: <FaDatabase />, 
    color: "from-pink-600 to-rose-500", 
    img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1000",
    description: "Design and management of large-scale geospatial databases (PostGIS/SQL). We ensure data quality and rapid retrieval through advanced automated ETL pipelines.", 
    features: ["Database Optimization", "Data Cleaning", "Automated Workflows"] 
  },
  { 
    id: "business-intelligence", 
    title: "Location Intelligence", 
    icon: <FaChartBar />, 
    color: "from-amber-600 to-yellow-500", 
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    description: "Transforming spatial data into strategic insights. We design custom interactive dashboards that link business performance to geographic locations to identify risks and opportunities.", 
    features: ["Custom Dashboards", "Spatial Analytics", "Risk Management"] 
  }
];

export default function ServicesShowcase() {
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();

  return (
    <section className="relative py-24 bg-white dark:bg-gray-950 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="mb-14 text-left">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter"
          >
            Our <span className="text-blue-600">Core Expertise</span>
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl mt-4 max-w-2xl font-medium leading-relaxed">
            Advanced geospatial solutions designed to help organizations understand and visualize the world with precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              isSelected={selected === index}
              onSelect={() => setSelected(index)}
            />
          ))}
        </div>

        {/* Dynamic Detailed Display Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-14 overflow-hidden rounded-[3rem] bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-2xl"
          >
            <div className="flex flex-col lg:flex-row min-h-[480px]">
              {/* Image Side */}
              <div className="lg:w-1/2 relative overflow-hidden h-72 lg:h-auto">
                <motion.img 
                  key={`img-${selected}`}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  src={services[selected].img} 
                  alt={services[selected].title} 
                  className="w-full h-full object-cover transition-transform duration-1000" 
                />
                <div className={`absolute inset-0 bg-gradient-to-tr ${services[selected].color} opacity-20`} />
              </div>
              
              {/* Content Side */}
              <div className="lg:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                <div className="flex items-center gap-5 mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${services[selected].color} text-white text-3xl shadow-lg`}>
                    {services[selected].icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic">
                    {services[selected].title}
                  </h3>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl leading-relaxed mb-8 font-medium">
                  {services[selected].description}
                </p>

                <div className="flex flex-wrap gap-3 mb-10">
                  {services[selected].features.map((f, i) => (
                    <span key={i} className="text-[11px] font-black uppercase tracking-widest text-blue-700 dark:text-blue-300 bg-white dark:bg-gray-800 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                      {f}
                    </span>
                  ))}
                </div>

                <motion.button
                  onClick={() => navigate(`/services#${services[selected].id}`)}
                  whileHover={{ x: 10 }}
                  className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 group w-fit"
                >
                  Explore Detailed Analysis <FaArrowRight />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ServiceCard({ service, isSelected, onSelect }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 25 });
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onClick={onSelect}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative p-8 rounded-[2.5rem] cursor-pointer transition-all duration-500 border-2 ${
        isSelected 
          ? "bg-white dark:bg-gray-900 border-blue-600 shadow-xl scale-[1.03]" 
          : "bg-white dark:bg-gray-900/40 border-gray-100 dark:border-gray-800 hover:border-blue-400/50 shadow-sm opacity-80"
      }`}
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-3xl mb-8 shadow-md`}>
        {service.icon}
      </div>
      <h3 className="text-xl font-black text-gray-900 dark:text-white mb-4 uppercase tracking-tighter">
        {service.title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-[15px] leading-relaxed font-semibold">
        {service.description.substring(0, 80)}...
      </p>
    </motion.div>
  );
}