import { motion } from "framer-motion";
import { FaLinkedinIn, FaEnvelope, FaMapMarkerAlt, FaAward, FaGraduationCap } from "react-icons/fa";
import { useState } from "react";
const teamMembers = [
  {
    id: 1,
    name: "Dr. Mohamed Badawy",
    role: "Chief Executive Officer",
    expertise: "BIM-GIS Integration & Digital Twins",
    image: "/assets/images/1691794846858.jpg",
    bio: "A visionary leader in integrating Building Information Modeling (BIM) with GIS. Dr. Badawy has pioneered digital transformation strategies for smart cities and overseen the development of complex digital twins for major national infrastructure projects across the MENA region.",
    education: "Ph.D. in Engineering & Geospatial Systems",
    location: "Cairo, Egypt",
    linkedin: "#",
    email: "m.badawy@geoinformatics.com",
    achievements: ["BIM Manager Certified", "Digital Twin Strategist", "20+ Years Experience"]
  },
  {
    id: 2,
    name: "Eng. Badr Barfan",
    role: "Head of AI & Remote Sensing",
    expertise: "Deep Learning & Satellite Imagery",
    image: "/assets/images/1609580749773.jpg",
    bio: "A specialist in applying Artificial Intelligence to Earth Observation. He develops proprietary Deep Learning architectures for automated feature extraction from high-resolution satellite imagery (VHR) and high-precision change detection algorithms.",
    education: "M.Sc. in AI & Remote Sensing",
    location: "Cairo, Egypt",
    linkedin: "#",
    email: "b.barfan@geoinformatics.com",
    achievements: ["TensorFlow Expert", "GeoAI Innovator", "Satellite Data Specialist"]
  },
  {
    id: 3,
    name: "Saad Barghouth",
    role: "Senior Spatial Data Architect",
    expertise: "Enterprise Geodatabases & Big Data",
    image: "/assets/images/IMG-20251112-WA0021.jpg",
    bio: "Expert in designing massive spatial data schemas and high-availability Enterprise Geodatabases. He specializes in SQL performance tuning for petabyte-scale datasets and ensuring data integrity across distributed cloud-native spatial environments.",
    education: "B.Sc. in Computer Science & Geomatics",
    location: "Cairo, Egypt",
    linkedin: "#",
    email: "s.barghouth@geoinformatics.com",
    achievements: ["PostgreSQL Master", "Data Security Lead", "Cloud Infrastructure"]
  },
  {
    id: 4,
    name: "Eng. Amr Elsager",
    role: "Lead GIS Developer",
    expertise: "Full-Stack Web GIS & Automation",
    image: "/assets/images/1649235665601.jpg",
    bio: "A full-stack engineer focused on building high-performance Web GIS platforms. Amr specializes in building custom ArcGIS Pro add-ins and automating complex spatial workflows using Python, ensuring seamless UX for large-scale map production.",
    education: "B.Sc. in Software Engineering & GIS",
    location: "Giza, Egypt",
    linkedin: "#",
    email: "a.elsager@geoinformatics.com",
    achievements: ["ArcGIS API Master", "Python Automation Lead", "Geospatial UI/UX"]
  },
  {
    id: 5,
    name: "Eng. Nassar",
    role: "Principal Solution Architect",
    expertise: "GIS Infrastructure & Security",
    image: "/assets/images/1764073606954.png",
    bio: "Specialized in engineering robust GIS site infrastructures. He designs highly secure, multi-tier system architectures that ensure 99.9% uptime for mission-critical geospatial portals while integrating with enterprise IAM systems.",
    education: "B.Sc. in Information Technology",
    location: "Cairo, Egypt",
    linkedin: "#",
    email: "nassar@geoinformatics.com",
    achievements: ["System Architecture", "Security Expert", "Enterprise Integration"]
  },
  {
    id: 6,
    name: "Eng. Kirolos",
    role: "Senior DevOps Engineer",
    expertise: "Spatial Cloud Ops & Virtualization",
    image: "/assets/images/1734470791454.jpg",
    bio: "Kirolos bridges the gap between development and operations. He specializes in containerizing geospatial workloads using Docker and Kubernetes, ensuring that spatial applications scale dynamically in AWS and Azure environments.",
    education: "B.Sc. in Computer Engineering",
    location: "Cairo, Egypt",
    linkedin: "#",
    email: "kirolos@geoinformatics.com",
    achievements: ["Kubernetes Specialist", "CI/CD Pipeline Lead", "Cloud-Native Expert"]
  },
  {
    id: 7,
    name: "Eng. Sherif",
    role: "Quality Assurance & QA/QC Lead",
    expertise: "Spatial Data Accuracy & Compliance",
    image: "/assets/images/1763940244673.jpg",
    bio: "Dedicated to geospatial data excellence. Sherif designs automated QA/QC workflows to ensure that all digital products meet international OGC standards and ISO 19115 metadata requirements for government-grade delivery.",
    education: "B.Sc. in Geomatics",
    location: "Cairo, Egypt",
    linkedin: "#",
    email: "sherif@geoinformatics.com",
    achievements: ["ISO Standards Expert", "Topology Specialist", "QC Automation"]
  },
  {
    id: 8,
    name: "Eng. Salah",
    role: "Drone Mapping & Surveying Lead",
    expertise: "UAV Photogrammetry & Geodesy",
    image: "/assets/images/1754711654272.jpg",
    bio: "Leader of UAV aerial survey operations. Salah specializes in producing high-accuracy cadastral maps and 3D terrain models using RTK/PPK and LiDAR sensors, delivering centimeter-level precision for engineering-grade projects.",
    education: "B.Sc. in Surveying Engineering",
    location: "Giza, Egypt",
    linkedin: "#",
    email: "salah@geoinformatics.com",
    achievements: ["Licensed Drone Pilot", "LiDAR Expert", "Precision Surveying"]
  }
];

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null);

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
            Meet The Experts
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6"
          >
            Our <span className="text-blue-600">Leadership Team</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            A multidisciplinary team of GIS specialists, data engineers, and spatial analysts dedicated to delivering world-class geospatial solutions.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedMember(member)}
              className="group relative bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 cursor-pointer border-2 border-gray-100 dark:border-gray-700 hover:border-blue-600 transition-all shadow-xl hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-3xl overflow-hidden ring-4 ring-blue-100 dark:ring-blue-900/50 group-hover:ring-blue-600 transition-all">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <FaAward size={20} />
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-3 uppercase tracking-wider">
                  {member.role}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 font-medium">
                  {member.expertise}
                </p>
                <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-500 text-xs">
                  <FaMapMarkerAlt size={12} />
                  <span>{member.location}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-3 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                <motion.a
                  href={member.linkedin}
                  whileHover={{ scale: 1.1, backgroundColor: "#0077b5" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-white transition-colors"
                >
                  <FaLinkedinIn size={14} />
                </motion.a>
                <motion.a
                  href={`mailto:${member.email}`}
                  whileHover={{ scale: 1.1, backgroundColor: "#1E88E5" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-white transition-colors"
                >
                  <FaEnvelope size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6"
        >
          {[
            { label: "Team Members", value: "50+", icon: <FaGraduationCap /> },
            { label: "Years Experience", value: "15+", icon: <FaAward /> },
            { label: "Certifications", value: "100+", icon: <FaAward /> },
            { label: "Projects Delivered", value: "200+", icon: <FaAward /> }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-3xl p-8 text-center border border-blue-100 dark:border-blue-900/50"
            >
              <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-4xl font-black text-gray-900 dark:text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Detailed Modal */}
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white dark:bg-gray-800 rounded-[3rem] p-12 shadow-2xl"
            >
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-red-500 hover:text-white transition-all"
              >
                ×
              </button>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="w-full rounded-3xl mb-6"
                  />
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                      <FaMapMarkerAlt size={16} />
                      <span className="text-sm font-bold">{selectedMember.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                      <FaGraduationCap size={16} />
                      <span className="text-sm font-bold">{selectedMember.education}</span>
                    </div>
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
                    {selectedMember.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-black uppercase tracking-wider mb-4">
                    {selectedMember.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {selectedMember.bio}
                  </p>
                  <div className="mb-6">
                    <h4 className="text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white mb-3">
                      Key Achievements
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-black uppercase"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <motion.a
                      href={selectedMember.linkedin}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black text-sm uppercase tracking-wider flex items-center gap-2"
                    >
                      <FaLinkedinIn /> LinkedIn
                    </motion.a>
                    <motion.a
                      href={`mailto:${selectedMember.email}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-black text-sm uppercase tracking-wider flex items-center gap-2"
                    >
                      <FaEnvelope /> Email
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

      </div>
    </section>
  );
}

