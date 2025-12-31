import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; 
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaGlobeAmericas, FaSatellite, FaCube, 
  FaDatabase, FaArrowRight, FaCheckCircle, FaTimes, FaChartBar,
  FaShieldAlt, FaMicrochip, FaProjectDiagram, FaBolt, FaDraftingCompass,
  FaLayerGroup, FaCogs, FaSearchLocation
} from "react-icons/fa";

const services = [
  {
    id: "enterprise-gis",
    title: "Enterprise GIS & Web Mapping",
    subtitle: "Scalable Geospatial Ecosystems",
    icon: <FaGlobeAmericas />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
    tags: ["ArcGIS Enterprise", "PostGIS", "Cloud Native"],
    description: "Designing and deploying large-scale Spatial Data Infrastructures (SDI) for government and corporate sectors.",
    extendedContent: "We specialize in building highly available GIS environments that integrate seamlessly with your existing IT infrastructure. From geodatabase design to custom web-based dashboards, we ensure your spatial data is a strategic asset, not just a collection of maps.",
    features: ["Automated ETL Pipelines", "Custom Web GIS Widgets", "Network & Routing Analysis", "OGC Standards Compliance", "Real-time Geofencing", "Role-based Access Control"],
    techStack: ["ArcGIS Pro/Server", "Python API", "PostgreSQL", "JavaScript API"],
    process: ["System Audit", "Database Schema Design", "Security Hardening", "Deployment"],
    businessValue: "Reduces cross-departmental data silos and improves operational efficiency by 40%."
  },
  {
    id: "remote-sensing",
    title: "Remote Sensing & AI Analytics",
    subtitle: "Next-Gen Earth Observation",
    icon: <FaSatellite />,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200",
    tags: ["Deep Learning", "Sentinel-2", "Object Detection"],
    description: "Harnessing satellite imagery and AI to extract actionable insights from earth observation data.",
    extendedContent: "Our AI-driven remote sensing pipeline automates the detection of illegal land use, agricultural health monitoring, and urban sprawl. We process multi-spectral and SAR data to provide clarity regardless of weather conditions.",
    features: ["Automated Change Detection", "LULC Classification", "Vegetation Indexing (NDVI)", "Urban Heat Island Analysis", "Disaster Impact Assessment"],
    techStack: ["Google Earth Engine", "TensorFlow", "ENVI", "QGIS"],
    process: ["Image Acquisition", "Radiometric Correction", "AI Model Training", "Insight Reporting"],
    businessValue: "Enables proactive monitoring of wide-area assets without the need for field visits."
  },
  {
    id: "drone-mapping",
    title: "Precision Drone Mapping",
    subtitle: "High-Resolution Surveying",
    icon: <FaDraftingCompass />,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200",
    tags: ["LiDAR", "Photogrammetry", "RTK"],
    description: "Centimeter-level accuracy aerial surveying for engineering, construction, and volumetric analysis.",
    extendedContent: "We provide high-density 3D point clouds and orthomosaics. Our drone services are integrated with RTK/PPK technology to deliver surveying-grade results for infrastructure projects and topographic studies.",
    features: ["Stockpile Volumetric Reports", "Digital Elevation Models (DEM)", "As-Built vs. Design Comparison", "Precision Topography", "3D Building Reconstruction"],
    techStack: ["Pix4D", "DJI Terra", "Global Mapper", "Autodesk Civil 3D"],
    process: ["Flight Mission Planning", "GCP Establishment", "Data Processing", "QA/QC Validation"],
    businessValue: "Delivers surveying data 15x faster than traditional land surveying methods."
  },
  {
    id: "digital-twins",
    title: "3D Digital Twins",
    subtitle: "Smart City Simulations",
    icon: <FaCube />,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200",
    tags: ["CityEngine", "BIM", "IoT Integration"],
    description: "Developing immersive, data-rich 3D replicas of urban environments for simulation and management.",
    extendedContent: "By bridging GIS and BIM, we create interactive 3D environments where you can visualize real-time IoT sensor data, simulate traffic patterns, and manage city assets in a unified 'virtual' command center.",
    features: ["Real-time IoT Visuals", "Urban Growth Simulation", "BIM-GIS Integration", "Shadow & Solar Analysis", "Virtual Reality (VR) Tours"],
    techStack: ["Esri CityEngine", "Unreal Engine 5", "Revit", "Cesium"],
    process: ["Reality Capture", "Semantic Modeling", "Data Integration", "Interactive UX"],
    businessValue: "Enhances stakeholder communication and reduces urban planning errors."
  },
  {
    id: "data-engineering",
    title: "Spatial Data Engineering",
    subtitle: "Optimized Geo-Pipelines",
    icon: <FaDatabase />,
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200",
    tags: ["Big Data", "Data Cleaning", "Cloud"],
    description: "Optimizing the lifecycle of geospatial data from collection to high-speed delivery.",
    extendedContent: "Massive spatial datasets require specialized storage and retrieval strategies. We build automated cleaning and migration pipelines that ensure your spatial database is optimized for millisecond query responses.",
    features: ["Database Architecture", "Automated Cleaning Scripts", "Cloud Data Migration", "Geo-API Customization", "Legacy Data Conversion"],
    techStack: ["PostGIS", "FME (Safe Software)", "Snowflake", "AWS/Azure"],
    process: ["Schema Profiling", "ETL Development", "Performance Tuning", "Automation"],
    businessValue: "Guarantees 100% data integrity and eliminates manual processing bottlenecks."
  },
  {
    id: "business-intelligence",
    title: "Location Intelligence",
    subtitle: "Spatial Strategy & BI",
    icon: <FaChartBar />,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200",
    tags: ["Spatial Dashboards", "ROI", "Demographics"],
    description: "Turning location data into market-leading strategy through advanced spatial analytics.",
    extendedContent: "Where is the best place for your next branch? Where are your delivery bottlenecks? We use spatial modeling and demographic data to answer these questions through interactive BI dashboards.",
    features: ["Optimal Site Selection", "Trade Area Analysis", "Supply Chain Mapping", "Customer Density Heatmaps", "Competitor Proximity Studies"],
    techStack: ["ArcGIS Dashboards", "Power BI", "Tableau", "Python (Pandas/GeoPandas)"],
    process: ["Question Definition", "Data Enrichment", "Spatial Modeling", "Dashboarding"],
    businessValue: "Empowers executive teams with visual evidence for site-selection and expansion."
  }
];

export default function Services() {
  const [active, setActive] = useState(null);
  const navigate = useNavigate();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const service = services.find(s => s.id === targetId);
      if (service) {
        setTimeout(() => {
          setActive(service);
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 400);
      }
    }
  }, [hash]);

  return (
    <div className="bg-white dark:bg-gray-950 transition-colors duration-500 min-h-screen font-sans">
      
      {/* Dynamic Background Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20 dark:opacity-40">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] bg-indigo-500 rounded-full blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-44 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.3em] mb-6 inline-block"
          >
            Engineering the Future of Location
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter uppercase leading-none">
            Our Core <span className="text-blue-600 italic">Capabilities</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium leading-relaxed">
            From deep space imagery to centimeter-accurate ground surveys, we deliver the precision your project demands.
          </p>
        </div>
      </section>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-6 pb-40 space-y-32">
        {services.map((service, index) => (
          <motion.div 
            key={service.id}
            id={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center group`}
          >
            {/* Image Box */}
            <div className="w-full lg:w-1/2 relative">
              <div 
                onClick={() => setActive(service)}
                className="relative rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
              >
                <img src={service.image} alt={service.title} className="w-full h-[450px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute bottom-10 left-10">
                  <span className="text-white/70 font-mono text-sm tracking-widest uppercase mb-2 block">Focus Area // 0{index + 1}</span>
                  <h4 className="text-white text-3xl font-black tracking-tighter uppercase italic">{service.subtitle}</h4>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-2xl group-hover:bg-blue-200 transition-colors" />
            </div>

            {/* Content Box */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl shadow-xl shadow-blue-600/20">
                  {service.icon}
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-none">
                    {service.title}
                  </h2>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-xl leading-relaxed font-medium italic border-l-4 border-blue-600 pl-6">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest border border-gray-200 dark:border-gray-700">
                    {tag}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => setActive(service)}
                className="group flex items-center gap-4 text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] hover:gap-6 transition-all"
              >
                Launch Technical Brief <FaArrowRight />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Technical Brief Modal */}
      <AnimatePresence>
        {active && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-gray-950/80 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 40 }} animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 w-full max-w-6xl max-h-[92vh] rounded-[3.5rem] overflow-hidden shadow-[0_0_100px_rgba(37,99,235,0.2)] flex flex-col lg:flex-row border border-gray-200 dark:border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sidebar: Technical Specs */}
              <div className="lg:w-[35%] bg-gray-50 dark:bg-gray-800/40 p-10 flex flex-col border-r border-gray-100 dark:border-gray-800">
                <div className="relative rounded-[2rem] overflow-hidden mb-10 shadow-lg h-48 lg:h-64">
                  <img src={active.image} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-blue-600/10" />
                </div>
                
                <div className="space-y-8">
                  <div>
                    <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                      <FaMicrochip /> Tech Stack
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {active.techStack.map(t => (
                        <span key={t} className="px-3 py-1.5 bg-white dark:bg-gray-800 rounded-xl text-[10px] font-bold text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-700 shadow-sm">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                      <FaProjectDiagram /> Implementation Process
                    </h5>
                    <div className="space-y-3">
                      {active.process.map((step, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs font-bold text-gray-600 dark:text-gray-400">
                          <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-[10px]">{i+1}</span>
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-10">
                  <div className="p-6 bg-blue-600 rounded-[2.5rem] text-white shadow-xl shadow-blue-600/30">
                    <p className="text-[9px] font-black uppercase opacity-70 tracking-widest mb-1 text-center">Business ROI</p>
                    <p className="text-sm font-bold text-center leading-relaxed italic">"{active.businessValue}"</p>
                  </div>
                </div>
              </div>

              {/* Main: Content & Features */}
              <div className="lg:w-[65%] p-10 lg:p-16 overflow-y-auto relative">
                <button 
                  onClick={() => setActive(null)} 
                  className="absolute top-10 right-10 w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                >
                  <FaTimes size={20} />
                </button>

                <div className="flex items-center gap-4 mb-6">
                   <div className="text-blue-600 text-4xl">{active.icon}</div>
                   <h2 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic leading-none">{active.title}</h2>
                </div>
                
                <p className="text-gray-500 dark:text-gray-400 text-xl leading-relaxed mb-12 font-medium">
                  {active.extendedContent}
                </p>

                <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                  <FaLayerGroup /> Solution Capabilities
                </h5>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 mb-16">
                  {active.features.map(f => (
                    <div key={f} className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-transparent hover:border-blue-500/20 transition-all">
                      <FaCheckCircle className="text-blue-500 mt-1 shrink-0" />
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300 leading-snug">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                   <button 
                    onClick={() => navigate("/contact")}
                    className="flex-1 py-5 bg-gray-950 dark:bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:brightness-125 transition-all"
                   >
                    Request Technical Proposal
                   </button>
                   <button 
                    onClick={() => setActive(null)}
                    className="px-10 py-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                   >
                    Close Brief
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}