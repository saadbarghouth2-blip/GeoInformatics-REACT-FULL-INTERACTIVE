import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom"; 
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaChevronDown, FaQuestionCircle, FaSearch, FaRobot, FaDatabase,
  FaLightbulb, FaTools, FaShieldAlt, FaInfoCircle, FaHeadset, FaRocket,
  FaNetworkWired, FaMicrochip, FaSatellite, FaCloudUploadAlt, FaCity, FaGlobeAmericas, FaPaperPlane
} from "react-icons/fa";

const faqs = [
  // --- Category: Services ---
  {
    id: 1,
    category: "Services",
    icon: <FaNetworkWired />,
    question: "What specific Enterprise GIS architectures do you support?",
    answer: "We specialize in multi-tier Enterprise GIS architectures. This includes High Availability (HA) setups for ArcGIS Enterprise (Portal, Server, Data Store) and distributed Open Source stacks using PostGIS/GeoServer clusters. Our designs focus on load balancing, failover mechanisms, and seamless integration with Active Directory/SAML for enterprise security."
  },
  {
    id: 2,
    category: "Services",
    icon: <FaGlobeAmericas />,
    question: "Do you provide custom Web-GIS dashboard development?",
    answer: "Yes, we develop high-performance spatial dashboards using React, Leaflet, and Mapbox. We integrate complex data visualization libraries like D3.js and Chart.js with real-time map layers to provide a 360-degree view of your operational assets and KPIs."
  },
  {
    id: 3,
    category: "Services",
    icon: <FaCity />,
    question: "Can you assist in Smart City planning and spatial analysis?",
    answer: "Absolutely. We provide urban heat map analysis, traffic flow simulation, and zoning optimization. Our services help municipalities plan infrastructure growth based on high-precision population density and environmental impact data."
  },

  // --- Category: Technology ---
  {
    id: 4,
    category: "Technology",
    icon: <FaDatabase />,
    question: "How do you handle Big Spatial Data and Real-time Feeds?",
    answer: "We leverage Spatial Data Lakes and NoSQL databases like MongoDB/Elasticsearch for high-velocity data. Using ArcGIS Velocity or GeoEvent Server, we process millions of GPS pings per second with sub-second spatial indexing and visualization."
  },
  {
    id: 5,
    category: "Technology",
    icon: <FaMicrochip />,
    question: "What is your methodology for GIS-BIM integration?",
    answer: "We bridge the gap between BIM and GIS using a 4-step process: Reality capture via LiDAR, semantic mapping of BIM objects to GIS attributes, API-driven synchronization (WebSockets), and visualization in engines like Unreal Engine 5 or CesiumJS."
  },
  {
    id: 6,
    category: "Technology",
    icon: <FaRobot />,
    question: "How do you apply Generative AI in Geospatial workflows?",
    answer: "We use LLMs to automate SQL spatial queries and complex Geocoding tasks. Additionally, we use Generative Adversarial Networks (GANs) for enhancing low-resolution satellite imagery and predicting urban expansion patterns based on historical data."
  },

  // --- Category: Data ---
  {
    id: 7,
    category: "Data",
    icon: <FaShieldAlt />,
    question: "How do you ensure OGC compliance and Data Governance?",
    answer: "Interoperability is mandatory in our projects. We strictly follow OGC standards (WMS, WFS, WMTS). Our governance framework includes automated Topology Rules, metadata management via ISO 19115, and versioned editing to maintain a 'Single Source of Truth'."
  },
  {
    id: 8,
    category: "Data",
    icon: <FaTools />,
    question: "What is your process for Legacy Data Migration?",
    answer: "We use advanced ETL (Extract, Transform, Load) tools like FME and custom Python scripts to clean, re-project, and migrate legacy CAD, Excel, or Shapefile data into structured Enterprise Geodatabases without any data loss."
  },
  {
    id: 9,
    category: "Data",
    icon: <FaDatabase />,
    question: "Do you offer Data Cleaning and Topology Correction?",
    answer: "Yes. We run automated scripts to detect overlapping polygons, silver polygons, and dangles. Our team then manually verifies critical errors to guarantee a 99.9% accurate geometric dataset ready for analysis."
  },

  // --- Category: Remote Sensing ---
  {
    id: 10,
    category: "Remote Sensing",
    icon: <FaSatellite />,
    question: "Which Deep Learning models do you use for Imagery Analysis?",
    answer: "We deploy U-Net and Mask R-CNN architectures for automated feature extraction. Our models excel in Change Detection, Building footprint extraction, and Land Use/Land Cover (LULC) classification using multi-spectral data."
  },
  {
    id: 11,
    category: "Remote Sensing",
    icon: <FaSatellite />,
    question: "Can you process Hyperspectral and LiDAR data?",
    answer: "Yes. We process LiDAR point clouds to generate high-resolution DEM/DTM models. Our hyperspectral analysis is used for precision agriculture, mineral exploration, and complex environmental monitoring."
  },
  {
    id: 12,
    category: "Remote Sensing",
    icon: <FaGlobeAmericas />,
    question: "Do you provide Time-Series Satellite Analysis?",
    answer: "We offer multi-temporal analysis to track changes over decades. This is vital for monitoring coastal erosion, deforestation, or the construction progress of mega-projects like the New Administrative Capital."
  },

  // --- Category: Cloud ---
  {
    id: 13,
    category: "Cloud",
    icon: <FaCloudUploadAlt />,
    question: "Do you support Cloud-Native GIS Migration (AWS/Azure)?",
    answer: "Yes, we handle seamless migrations to AWS (Amazon Aurora PostGIS), Azure (Azure Maps), and Google Cloud. We implement containerized GIS using Docker and Kubernetes to ensure automatic scaling based on user traffic."
  },
  {
    id: 14,
    category: "Cloud",
    icon: <FaShieldAlt />,
    question: "How is security handled in Cloud GIS environments?",
    answer: "We implement multi-layered security: Encryption at rest (TLS 1.3), Row-Level Security (RLS), and Attribute-Based Access Control (ABAC), alongside regular penetration testing on all Web-GIS endpoints."
  },

  // --- Category: Support ---
  {
    id: 15,
    category: "Support",
    icon: <FaHeadset />,
    question: "What are your SLA response times for Critical Systems?",
    answer: "Our Premium SLA guarantees a 1-hour response for P1 (System Down) incidents. We provide 24/7 proactive monitoring to ensure 99.9% uptime for mission-critical spatial applications and portals."
  },
  {
    id: 16,
    category: "Support",
    icon: <FaInfoCircle />,
    question: "Do you provide on-site technical support?",
    answer: "Yes, we can deploy resident engineers for large-scale enterprise projects to provide immediate troubleshooting, hands-on workflow optimization, and continuous system maintenance directly at your office."
  },

  // --- Category: Implementation ---
  {
    id: 17,
    category: "Implementation",
    icon: <FaRocket />,
    question: "What is the typical timeline for an Enterprise GIS rollout?",
    answer: "A standard rollout takes 6-12 months. This includes 2 months for Requirement Analysis, 4 months for Infrastructure & Development, and 2 months for UAT (User Acceptance Testing) and staff training."
  },
  {
    id: 18,
    category: "Implementation",
    icon: <FaLightbulb />,
    question: "Do you provide custom mobile GIS apps for field collection?",
    answer: "Yes, we build custom field applications using ArcGIS Survey123, Field Maps, or custom Flutter apps that work offline and sync data automatically once a satellite or cellular connection is established."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const categories = ["All", "Services", "Technology", "Data", "Remote Sensing", "Cloud", "Support", "Implementation"];

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesCategory = filter === "All" || faq.category === filter;
      const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [filter, searchTerm]);

  return (
    <section className="relative py-32 bg-white dark:bg-gray-950 transition-colors duration-500 overflow-hidden font-sans">
      
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-indigo-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }}
            className="px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] border border-blue-100 dark:border-blue-800"
          >
            Spatial Knowledge Hub
          </motion.span>
          <h2 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white mt-8 tracking-tighter uppercase italic leading-none">
            Expert <span className="text-blue-600">Answers</span>
          </h2>
          
          <div className="relative max-w-3xl mx-auto mt-12 group">
            <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-blue-600 z-10" />
            <input 
              type="text"
              placeholder="Search by keyword (e.g. LiDAR, Security, BIM)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-8 py-7 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-[2.5rem] focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 outline-none transition-all text-lg font-bold shadow-2xl dark:text-white"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === cat 
                ? "bg-blue-600 text-white shadow-xl scale-105" 
                : "bg-white dark:bg-gray-900 text-gray-500 border border-gray-200 dark:border-gray-800 hover:border-blue-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`group rounded-[2.5rem] border-2 transition-all duration-500 overflow-hidden ${
                    openId === faq.id 
                    ? "bg-blue-50/20 dark:bg-blue-900/10 border-blue-600/40 shadow-lg" 
                    : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800"
                  }`}
                >
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full p-8 md:p-10 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-8">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl transition-all duration-500 ${
                        openId === faq.id ? "bg-blue-600 text-white shadow-lg rotate-[360deg]" : "bg-gray-100 dark:bg-gray-800 text-gray-400 group-hover:text-blue-600"
                      }`}>
                        {faq.icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-blue-600 tracking-[0.3em] uppercase block mb-2">{faq.category}</span>
                        <h3 className={`text-xl md:text-2xl font-black transition-colors ${openId === faq.id ? "text-blue-600" : "text-gray-900 dark:text-white"}`}>
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <FaChevronDown className={`transition-transform duration-500 ${openId === faq.id ? "rotate-180 text-blue-600" : "text-gray-400"}`} />
                  </button>

                  <AnimatePresence>
                    {openId === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                      >
                        <div className="px-10 pb-12 md:ml-24 border-t border-blue-100 dark:border-blue-900/20 pt-10">
                          <p className="text-gray-600 dark:text-gray-400 text-xl leading-relaxed font-medium max-w-4xl">
                            {faq.answer}
                          </p>
                          <div className="mt-8 flex gap-4">
                            <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-blue-600/20 hover:scale-105 transition-transform">Learn More</button>
                            <button className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-xl text-[10px] font-black uppercase italic">Technical Documentation</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-[3rem] border-4 border-dashed border-gray-100 dark:border-gray-800">
                <FaSearch className="mx-auto text-5xl text-gray-200 mb-6" />
                <h3 className="text-2xl font-black text-gray-400 uppercase tracking-tighter">No matching technical insights found</h3>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* --- Custom Question Section (The "Hetta Helwa" Section) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 max-w-5xl mx-auto"
        >
          <div className="relative p-1 md:p-1.5 rounded-[3.5rem] bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 shadow-2xl">
            <div className="bg-white dark:bg-gray-900 rounded-[3.3rem] p-8 md:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                <div>
                  <div className="w-20 h-20 bg-blue-600/10 rounded-[2rem] flex items-center justify-center text-blue-600 text-3xl mb-8">
                    <FaHeadset className="animate-pulse" />
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tighter leading-none">
                    Didn't find your <br /> <span className="text-blue-600 italic">specific Answer?</span>
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 font-medium text-lg mb-8 leading-relaxed">
                    Our Senior Geospatial Architects are ready to analyze your unique challenge. Send us your query, and we'll get back to you with a technical roadmap.
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs font-black text-blue-600 uppercase tracking-[0.3em]">
                    <span className="flex h-3 w-3 rounded-full bg-blue-600 animate-ping"></span>
                    Architects Online Now
                  </div>
                </div>

                <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Inquiry Received!"); }}>
                  <div className="group">
                    <input 
                      type="text" 
                      placeholder="Full Name / Company"
                      className="w-full px-8 py-5 bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl text-gray-700 dark:text-white font-bold transition-all"
                      required
                    />
                  </div>
                  <div className="group">
                    <input 
                      type="email" 
                      placeholder="Professional Email Address"
                      className="w-full px-8 py-5 bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl text-gray-700 dark:text-white font-bold transition-all"
                      required
                    />
                  </div>
                  <div className="group">
                    <textarea 
                      placeholder="What is your technical question or project challenge?"
                      rows="4"
                      className="w-full px-8 py-5 bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl text-gray-700 dark:text-white font-bold transition-all resize-none"
                      required
                    ></textarea>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-[0.3em] shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-4 hover:bg-blue-700 transition-all text-xs"
                  >
                    Submit Inquiry <FaPaperPlane />
                  </motion.button>
                </form>

              </div>
            </div>
          </div>
        </motion.div>

{/* Final Enterprise CTA - Optimized Size */}
        <div className="mt-20 bg-gray-900 dark:bg-blue-600 rounded-[3rem] p-10 md:p-16 text-center text-white relative shadow-2xl overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          
          <div className="relative z-10">
            <FaRocket className="mx-auto text-4xl mb-6 text-blue-400" />
            
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase leading-tight tracking-tighter">
              Ready to Build the <br /> 
              <span className="italic underline decoration-blue-400">Future of Location?</span>
            </h2>
            
            <p className="text-blue-100/70 mb-10 max-w-xl mx-auto text-sm font-medium uppercase tracking-widest">
              Join the elite organizations leveraging our spatial intelligence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => navigate('/contact')} 
                className="w-full sm:w-auto px-8 py-4 bg-white text-blue-700 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl"
              >
                Start Your Roadmap
              </button>
              <button 
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/20 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-colors"
              >
                Service Catalog
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}