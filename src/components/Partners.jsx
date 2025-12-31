import { motion } from "framer-motion";
import { FaBuilding, FaGlobe, FaIndustry, FaUniversity } from "react-icons/fa";

const partners = [
  {
    id: 1,
    name: "Ministry of Transport",
    category: "Government",
    logo: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=200&fit=crop",
    description: "Strategic partner for national-scale transport infrastructure planning. Collaborating on major highway and railway projects with comprehensive GIS mapping, land use analysis, and spatial decision support systems.",
    projects: 6,
    location: "Egypt",
    partnershipSince: "2013",
    keyProjects: ["El-Dabaa Axis", "Kalabsha Axis", "Qous Axis", "Regional Ring Road"]
  },
  {
    id: 2,
    name: "NUCA (New Urban Communities Authority)",
    category: "Government",
    logo: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=200&fit=crop",
    description: "Enterprise GIS solutions for smart city utility networks across multiple new urban developments. Managing comprehensive utility infrastructure databases with real-time monitoring and automated QA/QC systems.",
    projects: 3,
    location: "Egypt",
    partnershipSince: "2018",
    keyProjects: ["New Obour City", "New Suez City", "15th of May City"]
  },
  {
    id: 3,
    name: "Environmental Compliance Center",
    category: "Government",
    logo: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=200&fit=crop",
    description: "Environmental monitoring and compliance systems across the Middle East. Delivering satellite-based change detection, environmental impact assessments, and regulatory compliance dashboards for large-scale projects.",
    projects: 4,
    location: "Saudi Arabia",
    partnershipSince: "2019",
    keyProjects: ["West Upper Egypt Study", "Medar Projects", "Disposal Sites Planning"]
  },
  {
    id: 4,
    name: "Marafi Company",
    category: "Private",
    logo: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=200&fit=crop",
    description: "Smart reserve monitoring and infrastructure planning solutions. Implementing IoT-integrated Web GIS platforms for wildlife conservation and marina site selection using advanced spatial analysis.",
    projects: 2,
    location: "Oman, Saudi Arabia",
    partnershipSince: "2021",
    keyProjects: ["Tuwaik Reserve", "Oman Marina Site Selection"]
  },
  {
    id: 5,
    name: "Golden Beach Village",
    category: "Private",
    logo: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=200&fit=crop",
    description: "3D GIS modeling and master planning for luxury resort developments. Creating immersive visualizations and terrain analysis for high-end real estate projects with precise topographic modeling.",
    projects: 1,
    location: "Egypt",
    partnershipSince: "2022",
    keyProjects: ["Golden Beach 3D Masterplan"]
  },
  {
    id: 6,
    name: "Regional Universities & Research Institutions",
    category: "Education",
    logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop",
    description: "Comprehensive GIS training programs and research collaboration initiatives. Providing specialized courses, workshops, and academic partnerships to advance geospatial education and innovation across the region.",
    projects: 10,
    location: "Multiple Countries",
    partnershipSince: "2015",
    keyProjects: ["GIS Certification Programs", "Research Collaborations", "Student Training"]
  }
];

const categories = [
  { name: "Government", icon: <FaBuilding />, count: 13 },
  { name: "Private", icon: <FaIndustry />, count: 8 },
  { name: "Education", icon: <FaUniversity />, count: 10 },
  { name: "International", icon: <FaGlobe />, count: 5 }
];

export default function Partners() {
  return (
    <section className="relative py-32 bg-white dark:bg-gray-900 transition-colors duration-500 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-6"
          >
            Trusted Partners
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6"
          >
            Clients & <span className="text-blue-600">Partners</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            We're proud to work with leading government entities, private organizations, and educational institutions across the Middle East.
          </motion.p>
        </div>

        {/* Category Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-3xl p-8 text-center border border-blue-100 dark:border-blue-900/50"
            >
              <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4 flex justify-center">
                {category.icon}
              </div>
              <div className="text-4xl font-black text-gray-900 dark:text-white mb-2">
                {category.count}+
              </div>
              <div className="text-sm font-black text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                {category.name}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group bg-white dark:bg-gray-800 rounded-3xl p-8 border-2 border-gray-100 dark:border-gray-700 hover:border-blue-600 transition-all shadow-xl hover:shadow-2xl"
            >
              {/* Logo */}
              <div className="mb-6 h-24 flex items-center justify-center bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-full max-w-full object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </div>

              {/* Content */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 mb-3 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider">
                  {partner.category}
                </span>
                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">
                  {partner.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                  {partner.description}
                </p>
              </div>

              {/* Stats */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                    Projects
                  </span>
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                    {partner.projects}
                  </span>
                </div>
                {partner.location && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-500 font-bold uppercase tracking-wider">
                      Location
                    </span>
                    <span className="text-gray-900 dark:text-white font-black">
                      {partner.location}
                    </span>
                  </div>
                )}
                {partner.partnershipSince && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-500 font-bold uppercase tracking-wider">
                      Since
                    </span>
                    <span className="text-gray-900 dark:text-white font-black">
                      {partner.partnershipSince}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 p-12 text-center text-white"
        >
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-4">Become Our Next Success Story</h3>
            <p className="text-blue-100 mb-8 text-lg font-medium max-w-2xl mx-auto">
              Join leading organizations leveraging our enterprise GIS solutions to transform their spatial operations.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-white text-blue-600 rounded-xl font-black text-sm uppercase tracking-wider shadow-2xl"
            >
              Start Your Project
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

