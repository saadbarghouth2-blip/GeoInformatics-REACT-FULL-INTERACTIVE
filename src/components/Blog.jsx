import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaCalendarAlt, FaArrowRight, FaClock, FaTimes, 
  FaQuoteLeft, FaTerminal, FaHashtag, FaMicrochip, FaDatabase, FaSatellite, FaCode 
} from "react-icons/fa";

// --- Team Images Assets ---
import imgSaad from "/assets/images/1714372188644.jpg";
import imgBadawy from "/assets/images/1691794846858.jpg";
import imgAmr from "/assets/images/1649235665601.jpg";
import imgBadr from "/assets/images/1609580749773.jpg";

const imgKilolos = "public/assets/images/1734470791454.jpg"; 

const categories = ["All", "Data", "Surveying", "BIM", "AI", "Automation"];

const blogPosts = [
  // --- SAAD BARGHOUTH (Data & Architecture) ---
  {
    id: 1, title: "PostGIS Performance: Scaling to 100M+ Records", excerpt: "Optimizing PostgreSQL for national cadastral systems using declarative partitioning.",
    fullContent: "Technical focus: R-Tree Indexing, Geometry Partitioning, and tuning work_mem for massive spatial joins.",
    author: { name: "Saad Barghouth", role: "Chief Geospatial Architect", avatar: imgSaad },
    date: "Dec 30, 2025", readTime: "15 min", category: "Data", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800", tags: ["PostGIS", "DB"]
  },
  {
    id: 2, title: "Enterprise SDE Versioning Strategies", excerpt: "Managing multi-user edits in global geodatabases without data loss.",
    fullContent: "Implementing Branch Versioning for Web GIS and conflict resolution in long-transaction environments.",
    author: { name: "Saad Barghouth", role: "Chief Geospatial Architect", avatar: imgSaad },
    date: "Dec 15, 2025", readTime: "11 min", category: "Data", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800", tags: ["SDE", "Enterprise"]
  },
  {
    id: 3, title: "Spatial Data Warehousing with BigQuery", excerpt: "Leveraging cloud-native spatial analytics for petabyte-scale geographic data.",
    fullContent: "Optimizing S2 cell clustering for lightning-fast global spatial queries in the cloud.",
    author: { name: "Saad Barghouth", role: "Chief Geospatial Architect", avatar: imgSaad },
    date: "Dec 05, 2025", readTime: "13 min", category: "Data", image: "https://images.unsplash.com/photo-1535376472810-5d229c65da09?w=800", tags: ["BigQuery", "Cloud"]
  },
  {
    id: 4, title: "Geo-Blockchain for Land Registry", excerpt: "Securing land ownership using immutable spatial smart contracts.",
    fullContent: "Using blockchain to prevent fraud in cadastral updates and verify ownership history.",
    author: { name: "Saad Barghouth", role: "Chief Geospatial Architect", avatar: imgSaad },
    date: "Nov 20, 2025", readTime: "16 min", category: "Data", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800", tags: ["Blockchain", "Web3"]
  },

  // --- KILOLOS TALAAT (Surveying & UAV) ---
  {
    id: 5, title: "RTK vs PPK: Urban Drone Mapping Standards", excerpt: "Achieving sub-centimeter accuracy in high-interference urban environments.",
    fullContent: "Strategies for multi-path error mitigation and coordinate transformation to ETM-Egypt.",
    author: { name: "Kilolos Talaat", role: "Drone Mapping & Surveying Lead", avatar: imgKilolos },
    date: "Dec 28, 2025", readTime: "10 min", category: "Surveying", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800", tags: ["UAV", "RTK"]
  },
  {
    id: 6, title: "LiDAR Point Cloud Densification", excerpt: "Optimizing 3D laser scanning output for high-resolution topographic modeling.",
    fullContent: "Ground vs Non-ground classification algorithms for precise DEM/DSM generation from millions of points.",
    author: { name: "Kilolos Talaat", role: "Drone Mapping & Surveying Lead", avatar: imgKilolos },
    date: "Dec 12, 2025", readTime: "14 min", category: "Surveying", image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800", tags: ["LiDAR", "3D"]
  },
  {
    id: 7, title: "Bathymetric Mapping with Echo Sounders", excerpt: "Underwater surveying techniques for coastal and port infrastructure.",
    fullContent: "Integration of GNSS and sonar for sub-surface mapping and dredging volume calculations.",
    author: { name: "Kilolos Talaat", role: "Drone Mapping & Surveying Lead", avatar: imgKilolos },
    date: "Nov 25, 2025", readTime: "12 min", category: "Surveying", image: "https://images.unsplash.com/photo-1551219059-b5f8e7acee56?w=800", tags: ["Bathymetry", "Ports"]
  },
  {
    id: 8, title: "Digital Preservation of Heritage Sites", excerpt: "Creating ultra-high-res 3D digital twins for historical preservation.",
    fullContent: "Using terrestrial and aerial photogrammetry for texture mapping complex historical facades.",
    author: { name: "Kilolos Talaat", role: "Drone Mapping & Surveying Lead", avatar: imgKilolos },
    date: "Nov 10, 2025", readTime: "15 min", category: "Surveying", image: "https://images.unsplash.com/photo-1565120130276-dfbd9a7a3ad7?w=800", tags: ["Heritage", "3D"]
  },

  // --- MOHAMED BADAWY (BIM & 3D) ---
  {
    id: 9, title: "BIM-GIS Lifecycle: Revit to ArcGIS Pro", excerpt: "Moving from architectural design to city-scale facility management.",
    fullContent: "Automating IFC-to-Multipatch conversion while preserving critical Revit metadata.",
    author: { name: "Mohamed Badawy", role: "BIM-GIS Integration Specialist", avatar: imgBadawy },
    date: "Dec 25, 2025", readTime: "12 min", category: "BIM", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800", tags: ["Revit", "BIM"]
  },
  {
    id: 10, title: "ArcGIS Indoors: Navigation Workflows", excerpt: "Building routable indoor networks for complex governmental buildings.",
    fullContent: "Floorplan preparation, vertical transition routing, and Indoor Positioning (IPS) implementation.",
    author: { name: "Mohamed Badawy", role: "BIM-GIS Integration Specialist", avatar: imgBadawy },
    date: "Dec 10, 2025", readTime: "13 min", category: "BIM", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800", tags: ["Indoors", "Facilities"]
  },
  {
    id: 11, title: "Smart Cities in 3D Web Scenes", excerpt: "Developing high-performance 3D dashboards for urban planners.",
    fullContent: "Leveraging I3S and 3D Tiles for streaming city-scale models to standard browsers.",
    author: { name: "Mohamed Badawy", role: "BIM-GIS Integration Specialist", avatar: imgBadawy },
    date: "Nov 28, 2025", readTime: "10 min", category: "BIM", image: "https://images.unsplash.com/photo-1449156003053-c306a0482905?w=800", tags: ["SmartCity", "3D Web"]
  },
  {
    id: 12, title: "Real-time IoT in 3D GIS Dashboards", excerpt: "Monitoring building structural health through live spatial sensor feeds.",
    fullContent: "Connecting MQTT streams to 3D components for real-time asset tracking and safety monitoring.",
    author: { name: "Mohamed Badawy", role: "BIM-GIS Integration Specialist", avatar: imgBadawy },
    date: "Nov 05, 2025", readTime: "14 min", category: "BIM", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800", tags: ["IoT", "3D"]
  },

  // --- BADR BARFAN (AI & Automation) ---
  {
    id: 13, title: "GeoAI: Building Extraction with CNNs", excerpt: "Leveraging Mask R-CNN to automate national-scale urban mapping.",
    fullContent: "Training on 0.3m imagery and implementing automated polygon edge regularization.",
    author: { name: "Badr Barfan", role: "Sr. Automation & AI Engineer", avatar: imgBadr },
    date: "Dec 20, 2025", readTime: "18 min", category: "AI", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800", tags: ["CNN", "GeoAI"]
  },
  {
    id: 14, title: "LULC Classification with TensorFlow", excerpt: "Automated Land Use mapping using Sentinel-2 and deep learning.",
    fullContent: "Supervised classification models for real-time monitoring of agricultural encroachment.",
    author: { name: "Badr Barfan", role: "Sr. Automation & AI Engineer", avatar: imgBadr },
    date: "Dec 05, 2025", readTime: "20 min", category: "AI", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800", tags: ["TensorFlow", "LULC"]
  },
  {
    id: 15, title: "3D Object Detection in LiDAR", excerpt: "Using AI to classify power lines and poles in massive point clouds.",
    fullContent: "PointNet++ architectures for semantic segmentation of electrical infrastructure.",
    author: { name: "Badr Barfan", role: "Sr. Automation & AI Engineer", avatar: imgBadr },
    date: "Nov 15, 2025", readTime: "17 min", category: "AI", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800", tags: ["LiDAR AI", "Python"]
  },
  {
    id: 16, title: "Predictive Analytics for Traffic Flow", excerpt: "Spatial-temporal models to predict urban congestion.",
    fullContent: "Using LSTM networks to forecast traffic patterns based on historical spatial probe data.",
    author: { name: "Badr Barfan", role: "Sr. Automation & AI Engineer", avatar: imgBadr },
    date: "Nov 01, 2025", readTime: "13 min", category: "AI", image: "https://images.unsplash.com/photo-1506796115724-999c235a89a5?w=800", tags: ["Predictive", "Urban"]
  },

  // --- AMR ELSAGER (Automation & Solutions) ---
  {
    id: 17, title: "Automating Topology Checks with ArcPy", excerpt: "Running complex GIS rulesets on thousands of features per minute.",
    fullContent: "Custom Python toolboxes designed for high-speed multi-user GDB validation.",
    author: { name: "amr elsager", role: "GIS Solutions Engineer", avatar: imgAmr },
    date: "Dec 18, 2025", readTime: "9 min", category: "Automation", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800", tags: ["ArcPy", "SDE"]
  },
  {
    id: 18, title: "FME Pipelines for Spatial ETL", excerpt: "Automating data migration between disparate GIS and CAD formats.",
    fullContent: "Transforming complex IFC schemas into GIS features with 100% data integrity.",
    author: { name: "amr elsager", role: "GIS Solutions Engineer", avatar: imgAmr },
    date: "Dec 01, 2025", readTime: "10 min", category: "Automation", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800", tags: ["FME", "ETL"]
  },
  {
    id: 19, title: "Web GIS Dashboard Automation", excerpt: "Refreshing ArcGIS Online statistics daily using Python API.",
    fullContent: "Scheduling cloud-native scripts to provide up-to-date KPIs for project stakeholders.",
    author: { name: "amr elsager", role: "GIS Solutions Engineer", avatar: imgAmr },
    date: "Nov 12, 2025", readTime: "8 min", category: "Automation", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800", tags: ["Dashboard", "Python"]
  },
  {
    id: 20, title: "Massive PDF Map Production", excerpt: "Generating 1000+ custom maps via ArcPy.mp server scripts.",
    fullContent: "Automating layout production for national agricultural census reports.",
    author: { name: "amr elsager", role: "GIS Solutions Engineer", avatar: imgAmr },
    date: "Oct 25, 2025", readTime: "11 min", category: "Automation", image: "https://images.unsplash.com/photo-1524666041070-9d87656c25bb?w=800", tags: ["Cartography", "Server"]
  }
];

export default function BlogSection() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    document.body.style.overflow = selectedPost ? "hidden" : "unset";
  }, [selectedPost]);

  const filteredPosts = activeTab === "All" 
    ? blogPosts 
    : blogPosts.filter(p => p.category === activeTab);

  return (
    <section className="py-32 bg-white dark:bg-[#030712] transition-all">
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-24 flex flex-col xl:flex-row items-end justify-between gap-12">
          <div className="flex-1">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex items-center gap-3 text-blue-600 font-black uppercase tracking-[0.6em] text-[10px] mb-8">
              <FaTerminal className="animate-pulse" /> Engineering Intelligence Hub
            </motion.div>
            <h2 className="text-7xl md:text-[10rem] font-black text-slate-950 dark:text-white tracking-tighter leading-[0.75]">
               OUR <span className="text-blue-600 italic">INSIGHTS.</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2 pb-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === cat 
                  ? "bg-blue-600 text-white shadow-2xl shadow-blue-500/40" 
                  : "bg-slate-100 dark:bg-white/5 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Ultra Grid (20 Posts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setSelectedPost(post)}
                className="group cursor-pointer bg-slate-50 dark:bg-white/[0.02] rounded-[3rem] border border-slate-100 dark:border-white/5 overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-64 relative overflow-hidden">
                  <img src={post.image} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" alt="" />
                  <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full text-[8px] font-black text-blue-600 uppercase">
                    {post.category}
                  </div>
                </div>

                <div className="p-10 flex flex-col flex-1">
                  <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-6 leading-tight group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <div className="mt-auto pt-8 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={post.author.avatar} className="w-10 h-10 rounded-xl object-cover border-2 border-white dark:border-slate-800 shadow-lg" alt="" />
                      <div>
                        <p className="text-[11px] font-black text-slate-950 dark:text-white uppercase leading-none">{post.author.name}</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">{post.readTime} read</p>
                      </div>
                    </div>
                    <FaArrowRight className="text-slate-300 group-hover:text-blue-600 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal Experience */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-white dark:bg-slate-950 overflow-y-auto"
              onClick={() => setSelectedPost(null)}
            >
              <div className="max-w-6xl mx-auto px-6 py-24 relative">
                 <button onClick={() => setSelectedPost(null)} className="fixed top-10 right-10 p-6 bg-slate-100 dark:bg-white/5 rounded-full hover:rotate-90 transition-all z-[110]">
                    <FaTimes size={24} className="text-slate-900 dark:text-white" />
                 </button>

                 <div className="space-y-16">
                    <div className="text-center space-y-8">
                       <span className="text-blue-600 text-xs font-black uppercase tracking-[0.4em]">{selectedPost.category} Mastery</span>
                       <h2 className="text-5xl md:text-[7rem] font-black text-slate-950 dark:text-white tracking-tighter leading-none">
                          {selectedPost.title}
                       </h2>
                       <div className="flex items-center justify-center gap-8 py-10 border-y border-slate-100 dark:border-white/5">
                          <img src={selectedPost.author.avatar} className="w-24 h-24 rounded-[2.5rem] object-cover shadow-2xl border-4 border-white dark:border-slate-900" alt="" />
                          <div className="text-left">
                             <p className="text-3xl font-black text-slate-950 dark:text-white uppercase leading-none">{selectedPost.author.name}</p>
                             <p className="text-sm font-black text-blue-600 uppercase tracking-widest mt-2">{selectedPost.author.role}</p>
                          </div>
                       </div>
                    </div>

                    <img src={selectedPost.image} className="w-full h-[600px] object-cover rounded-[5rem] shadow-3xl" alt="" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                       <div className="lg:col-span-8 space-y-12">
                          <div className="bg-slate-50 dark:bg-white/[0.03] p-16 rounded-[4rem] relative overflow-hidden border-l-8 border-blue-600">
                             <FaQuoteLeft className="text-7xl text-blue-600 opacity-10 absolute top-8 left-8" />
                             <p className="text-3xl font-black italic text-slate-800 dark:text-slate-200 leading-snug relative z-10">
                                {selectedPost.excerpt}
                             </p>
                          </div>
                          <div className="text-2xl font-medium text-slate-600 dark:text-slate-400 leading-[2.3] whitespace-pre-line">
                             {selectedPost.fullContent}
                             {"\n\n"}
                             This strategy ensures that the geospatial infrastructure remains resilient, scalable, and capable of supporting high-precision decision-making at an enterprise level.
                          </div>
                          
                          <div className="flex flex-wrap gap-4 pt-12">
                             {selectedPost.tags.map(t => (
                               <span key={t} className="px-8 py-4 bg-slate-100 dark:bg-white/5 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                 #{t}
                               </span>
                             ))}
                          </div>
                       </div>
                       
                       <div className="lg:col-span-4">
                          <div className="sticky top-24 p-12 bg-blue-600 rounded-[4rem] text-white shadow-3xl">
                             <FaCode className="text-5xl mb-8 opacity-40" />
                             <h4 className="text-3xl font-black mb-6 tracking-tighter">Expert Review</h4>
                             <p className="text-sm font-bold opacity-80 mb-10 leading-relaxed">Need {selectedPost.author.name.split(' ')[0]}'s expertise for your infrastructure?</p>
                             <button className="w-full py-6 bg-white text-blue-600 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-950 hover:text-white transition-all">
                                Consult Now
                             </button>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}