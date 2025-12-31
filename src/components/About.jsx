import { FaUsers, FaLightbulb, FaCheckCircle, FaGlobe, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function About() {
  const features = [
    {
      icon: <FaUsers size={28} className="text-indigo-500 dark:text-indigo-400" />,
      title: "Expert Team",
      desc: "Our team consists of highly skilled GIS and Remote Sensing experts with years of experience in spatial data analysis, mapping, and geospatial solutions."
    },
    {
      icon: <FaLightbulb size={28} className="text-green-500 dark:text-green-400" />,
      title: "Innovative Solutions",
      desc: "We create smart GIS platforms and spatial analysis tools that allow organizations to make data-driven decisions."
    },
    {
      icon: <FaCheckCircle size={28} className="text-yellow-500 dark:text-yellow-400" />,
      title: "Data Accuracy",
      desc: "We ensure the highest quality of spatial data and analytics by integrating multiple data sources and performing rigorous quality checks."
    },
    {
      icon: <FaGlobe size={28} className="text-purple-500 dark:text-purple-400" />,
      title: "Global Coverage",
      desc: "Our geospatial solutions are designed to support both local and international projects, from city planning to environmental assessments."
    }
  ];

  const images = [
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop",
  ];

  return (
    <section
      id="about"
      className="relative py-28 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12">
        {/* Text Content */}
        <div className="lg:w-1/2 flex flex-col gap-6">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            At <span className="font-semibold text-indigo-600 dark:text-indigo-400">GeoInformatics for Information Systems</span>, we deliver comprehensive 
            <span className="font-semibold text-green-600 dark:text-green-400"> GIS systems</span>, 
            <span className="font-semibold text-yellow-600 dark:text-yellow-400"> spatial databases</span>, 
            and <span className="font-semibold text-indigo-600 dark:text-indigo-400"> smart mapping platforms</span> to support effective decision-making across multiple sectors including transportation, urban planning, environmental monitoring, and infrastructure development.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Our solutions leverage cutting-edge geospatial technologies, remote sensing, and advanced analytics. We transform raw spatial data into actionable insights, enabling organizations to optimize operations, reduce risks, and make strategic decisions. With over 15 years of experience and 200+ successful projects across the Middle East, we are the trusted partner for enterprise geospatial solutions.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            We specialize in Enterprise GIS implementation, AI-powered remote sensing, drone photogrammetry, 3D digital twins, spatial data engineering, and decision support systems. Our team of 50+ certified professionals combines technical excellence with deep industry knowledge to deliver solutions that drive real business value.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {features.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-transform duration-500 transform hover:-translate-y-2 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  {card.icon}
                  <h3 className="font-semibold text-lg">{card.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{card.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA to Team Page */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8"
          >
            <Link
              to="/team"
              className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Meet Our Team <FaArrowRight />
            </Link>
          </motion.div>
        </div>

        {/* Image Grid */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          {images.map((src, idx) => (
            <div
              key={idx}
              className={`overflow-hidden rounded-xl shadow-lg transform transition-transform duration-700 hover:scale-105 hover:rotate-1 ${
                idx === 0 ? "col-span-2 row-span-1 h-96" : "h-48"
              }`}
            >
              <img
                src={src}
                alt={`Geo Image ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
