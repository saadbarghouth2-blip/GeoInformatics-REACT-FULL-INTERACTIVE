import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaReact, FaAws, FaPython, FaNodeJs, FaServer, FaDocker, 
  FaTerminal, FaCode, FaTimes, FaSearch, FaDatabase, FaMobileAlt, FaCloud
} from "react-icons/fa";
import { 
  SiArcgis, SiQgis, SiTailwindcss, SiPostgresql, SiTerraform, SiKubernetes, 
  SiMapbox, SiOpenlayers, SiApachespark, SiTypescript, SiNextdotjs, SiFlutter, 
  SiLeaflet, SiMongodb, SiRedis, SiElasticsearch, SiFigma, SiGithubactions,
  SiGooglecloud, SiGraphql
} from "react-icons/si";

// 1. Database with 25+ Technologies
const technologies = [
  // --- GEOSPATIAL ---
  { name: "ArcGIS Enterprise", icon: <SiArcgis />, color: "#007AC2", category: "Geospatial", desc: "Corporate-level GIS infrastructure and spatial data management. Specialized in Portal, Server, and Data Store orchestration.", proficiency: 98, level: "L7 Architecture" },
  { name: "Mapbox GL JS", icon: <SiMapbox />, color: "#4264fb", category: "Geospatial", desc: "High-performance vector tile rendering with custom GL shaders and real-time data visualization.", proficiency: 95, level: "Expert" },
  { name: "PostGIS", icon: <SiPostgresql />, color: "#336791", category: "Geospatial", desc: "Advanced spatial database indexing and geometry processing. Optimized for massive spatial datasets.", proficiency: 99, level: "Mastery" },
  { name: "GeoServer", icon: <FaServer />, color: "#62A0D3", category: "Geospatial", desc: "Open-source Java server for sharing geospatial data using OGC standards (WMS, WFS, WCS).", proficiency: 88, level: "Integrator" },
  { name: "OpenLayers", icon: <SiOpenlayers />, color: "#273B81", category: "Geospatial", desc: "Heavy-duty mapping library for complex GIS web apps. Expert in custom projections and massive vector layers.", proficiency: 92, level: "Advanced" },
  { name: "Leaflet", icon: <SiLeaflet />, color: "#199900", category: "Geospatial", desc: "Lightweight mapping engine for mobile-first spatial applications and quick interactive maps.", proficiency: 96, level: "Expert" },
  { name: "QGIS Desktop", icon: <SiQgis />, color: "#589632", category: "Geospatial", desc: "Professional cartography and spatial analysis. Specialized in PyQGIS automation and plugin development.", proficiency: 94, level: "Specialist" },

  // --- FRONTEND ---
  { name: "Next.js", icon: <SiNextdotjs />, color: "#000000", category: "Frontend", desc: "Full-stack React framework for production-grade apps. Expert in SSR, ISR, and App Router architecture.", proficiency: 97, level: "Senior L6" },
  { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", category: "Frontend", desc: "Type-safe development for large-scale enterprise codebases to ensure stability and maintainability.", proficiency: 94, level: "Expert" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4", category: "Frontend", desc: "Utility-first CSS framework for rapid UI development and custom design systems.", proficiency: 99, level: "Master" },
  { name: "GraphQL", icon: <SiGraphql />, color: "#E10098", category: "Frontend", desc: "Modern API query language for efficient data fetching and complex state management.", proficiency: 89, level: "Integrator" },
  { name: "Figma", icon: <SiFigma />, color: "#F24E1E", category: "Frontend", desc: "Collaborative interface design and rapid prototyping of GIS dashboards and user workflows.", proficiency: 90, level: "Designer" },

  // --- BACKEND & DATA ---
  { name: "Node.js", icon: <FaNodeJs />, color: "#339933", category: "Backend", desc: "Scalable backend services using event-driven, non-blocking I/O for real-time GIS updates.", proficiency: 92, level: "Architect" },
  { name: "Python / AI", icon: <FaPython />, color: "#3776AB", category: "Backend", desc: "Automated geoprocessing, ML spatial models, and advanced data science pipelines.", proficiency: 95, level: "Data Science" },
  { name: "Apache Spark", icon: <SiApachespark />, color: "#E25A1C", category: "Backend", desc: "Unified analytics engine for big data processing and large-scale spatial analytics.", proficiency: 82, level: "Big Data" },
  { name: "Elasticsearch", icon: <SiElasticsearch />, color: "#005571", category: "Backend", desc: "Distributed search and analytics engine for high-volume logs and spatial metadata.", proficiency: 86, level: "Specialist" },
  { name: "Redis", icon: <SiRedis />, color: "#DC382D", category: "Backend", desc: "In-memory data structure store for ultra-fast caching and real-time messaging.", proficiency: 90, level: "Expert" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", category: "Backend", desc: "NoSQL document database for flexible data modeling and rapid prototyping.", proficiency: 88, level: "L5 Admin" },

  // --- CLOUD & DEVOPS ---
  { name: "AWS", icon: <FaAws />, color: "#FF9900", category: "Cloud & DevOps", desc: "Expertise in EC2, S3, Lambda, and VPC for high-availability spatial cloud architectures.", proficiency: 91, level: "Cloud Architect" },
  { name: "Google Cloud", icon: <SiGooglecloud />, color: "#4285F4", category: "Cloud & DevOps", desc: "Utilizing BigQuery and App Engine for scalable data analysis and global hosting.", proficiency: 85, level: "Specialist" },
  { name: "Kubernetes", icon: <SiKubernetes />, color: "#326CE5", category: "Cloud & DevOps", desc: "Container orchestration for automated deployment, scaling, and management of microservices.", proficiency: 84, level: "DevOps" },
  { name: "Docker", icon: <FaDocker />, color: "#2496ED", category: "Cloud & DevOps", desc: "Packaging applications into containers for consistent development and production environments.", proficiency: 96, level: "Expert" },
  { name: "Terraform", icon: <SiTerraform />, color: "#7B42BC", category: "Cloud & DevOps", desc: "Defining and providing data center infrastructure using a high-level configuration language.", proficiency: 82, level: "Automation" },
  { name: "GitHub Actions", icon: <SiGithubactions />, color: "#2088FF", category: "Cloud & DevOps", desc: "Automating CI/CD workflows for building, testing, and deploying from GitHub directly.", proficiency: 90, level: "Automation" },

  // --- MOBILE ---
  { name: "Flutter", icon: <SiFlutter />, color: "#02569B", category: "Mobile", desc: "Developing natively compiled, multi-platform GIS mobile applications from a single codebase.", proficiency: 88, level: "Mobile L5" },
];

const categories = ["All", "Geospatial", "Frontend", "Backend", "Cloud & DevOps", "Mobile"];

function Technologies() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);

  const filteredItems = useMemo(() => {
    return technologies.filter((t) => {
      const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           t.desc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === "All" || t.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-500 overflow-hidden min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-8 mb-16">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="mb-4"
            >
              <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-2">
                Full-Stack Sovereignty
              </span>
              <h2 className="text-6xl font-black text-gray-800 dark:text-white mb-6 tracking-tighter leading-none uppercase">
                Technical <span className="text-blue-600">Ecosystem</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg font-medium leading-relaxed max-w-2xl">
                We bridge the gap between complex geospatial engineering and modern full-stack development. 
                Our curated selection of technologies ensures high-concurrency, sub-second latency, and industrial-grade scalability for every deployment.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-2 mt-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${
                    activeFilter === cat 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" 
                      : "bg-white dark:bg-gray-800 text-gray-500 hover:border-blue-500 border border-gray-200 dark:border-gray-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full xl:w-96 group">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
            <input 
              type="text" 
              placeholder="QUERY STACK COMPONENT..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white dark:bg-gray-800 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl shadow-xl dark:text-white transition-all font-black text-[10px] uppercase tracking-widest"
            />
          </div>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          <div className={`transition-all duration-500 grid gap-6 ${selectedTech ? 'lg:w-2/3 grid-cols-2 xl:grid-cols-3' : 'lg:w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'}`}>
            <AnimatePresence>
              {filteredItems.map((tech) => (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedTech(selectedTech?.name === tech.name ? null : tech)}
                  style={{ 
                    backgroundColor: selectedTech?.name === tech.name ? tech.color : '',
                    borderColor: tech.color + '33'
                  }}
                  className={`group relative p-10 rounded-[2.5rem] cursor-pointer border-2 transition-all duration-300 aspect-square flex flex-col items-center justify-center text-center shadow-sm
                    ${selectedTech?.name === tech.name 
                      ? "shadow-2xl text-white border-transparent" 
                      : "bg-white dark:bg-gray-800 text-gray-800 dark:text-white hover:shadow-xl"
                    }`}
                >
                  <div className={`text-4xl mb-4 transition-transform group-hover:rotate-6 ${selectedTech?.name === tech.name ? "text-white" : ""}`} style={{ color: selectedTech?.name === tech.name ? "#fff" : tech.color }}>
                    {tech.icon}
                  </div>
                  <h4 className="font-black text-xl leading-tight uppercase tracking-tighter">{tech.name}</h4>
                  <p className={`text-[9px] font-black uppercase tracking-[0.2em] mt-2 opacity-50`}>{tech.category}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Sidebar Inspector */}
          <AnimatePresence>
            {selectedTech && (
              <motion.div
                initial={{ x: 600, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 600, opacity: 0 }}
                className="lg:w-1/3 w-full bg-white dark:bg-gray-800 p-10 rounded-[3.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 sticky top-10"
              >
                <button onClick={() => setSelectedTech(null)} className="absolute top-8 right-8 text-gray-400 hover:text-red-500 transition-colors">
                  <FaTimes size={24} />
                </button>

                <div className="flex flex-col items-center text-center mb-10">
                  <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-[3rem] text-8xl mb-6 shadow-inner" style={{ color: selectedTech.color }}>
                    {selectedTech.icon}
                  </div>
                  <h3 className="text-4xl font-black text-gray-800 dark:text-white uppercase tracking-tighter">{selectedTech.name}</h3>
                  <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mt-4">{selectedTech.level}</span>
                </div>

                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Architecture Mastery</span>
                      <span className="font-black dark:text-white">{selectedTech.proficiency}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 dark:bg-gray-900 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${selectedTech.proficiency}%` }} className="h-full bg-blue-600" />
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed text-center font-medium italic">"{selectedTech.desc}"</p>
                  
                  <div className="grid gap-3">
                    {["Production Optimized", "Security Audited", "Cloud Native"].map((f, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                        <FaCode className="text-blue-600" /> 
                        <span className="text-sm font-bold dark:text-gray-200">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Technologies;