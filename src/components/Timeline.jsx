import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FaMapMarkerAlt, FaAward, FaRocket, FaChartLine, FaGlobe, FaLayerGroup } from "react-icons/fa";

const milestones = [
  {
    year: "2010",
    title: "Company Founded",
    description: "GeoInformatics was established with a vision to revolutionize spatial intelligence across the Middle East.",
    icon: <FaRocket />,
    color: "from-blue-500 to-cyan-500",
    achievements: ["Started with 5 team members", "First GIS project launched"]
  },
  {
    year: "2013",
    title: "First National Project",
    description: "Successfully delivered our first enterprise GIS solution for the Ministry of Transport, establishing our reputation.",
    icon: <FaMapMarkerAlt />,
    color: "from-indigo-500 to-purple-500",
    achievements: ["Ministry of Transport partnership", "50+ projects completed"]
  },
  {
    year: "2016",
    title: "Regional Expansion",
    description: "Extended operations to Saudi Arabia, delivering environmental compliance systems and remote sensing solutions.",
    icon: <FaGlobe />,
    color: "from-green-500 to-emerald-500",
    achievements: ["KSA operations launched", "100+ team members"]
  },
  {
    year: "2019",
    title: "AI & Machine Learning Integration",
    description: "Pioneered AI-driven spatial analytics, introducing deep learning models for automated feature extraction.",
    icon: <FaChartLine />,
    color: "from-orange-500 to-red-500",
    achievements: ["AI division established", "200+ projects milestone"]
  },
  {
    year: "2022",
    title: "3D Digital Twins Platform",
    description: "Launched comprehensive 3D visualization services using CityEngine and Unreal Engine for smart city planning.",
    icon: <FaLayerGroup />,
    color: "from-pink-500 to-rose-500",
    achievements: ["3D visualization division", "International recognition"]
  },
  {
    year: "2024",
    title: "Industry Leadership",
    description: "Recognized as a leading GIS consultancy in the region, serving 500+ organizations across multiple sectors.",
    icon: <FaAward />,
    color: "from-amber-500 to-yellow-500",
    achievements: ["500+ clients", "50+ team members", "National recognition"]
  }
];

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const progressBar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-950/20 overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-6">
            Our Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
            Company <span className="text-blue-600">Timeline</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A journey of innovation, growth, and excellence in geospatial intelligence
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative">
          
          {/* Progress Line */}
          <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gray-200 dark:bg-gray-700">
            <motion.div
              style={{ height: progressBar }}
              className="w-full bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 rounded-full"
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-24">
            {milestones.map((milestone, index) => (
              <TimelineItem
                key={milestone.year}
                milestone={milestone}
                index={index}
                isEven={index % 2 === 0}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function TimelineItem({ milestone, index, isEven }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -100 : 100 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`relative flex items-center gap-8 md:gap-16 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline Dot */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.2 + 0.4, type: "spring", stiffness: 200 }}
          className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${milestone.color} flex items-center justify-center text-white text-xl md:text-2xl shadow-2xl border-4 border-white dark:border-gray-900`}
        >
          {milestone.icon}
        </motion.div>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1.5, opacity: 0 } : {}}
          transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
          className={`absolute inset-0 rounded-full bg-gradient-to-br ${milestone.color} blur-xl`}
        />
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.2 + 0.3 }}
        className={`flex-1 ${
          isEven ? "md:text-right" : "md:text-left"
        } md:w-1/2`}
      >
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-blue-500 transition-all group hover:scale-105">
          
          {/* Year Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${milestone.color} text-white text-sm font-black uppercase tracking-wider mb-4`}>
            <span>{milestone.year}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">
            {milestone.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed font-medium">
            {milestone.description}
          </p>

          {/* Achievements */}
          <div className="flex flex-wrap gap-2">
            {milestone.achievements.map((achievement, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.2 + 0.5 + i * 0.1 }}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-black uppercase tracking-wider"
              >
                {achievement}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Empty space for alignment */}
      <div className="hidden md:block md:w-1/2" />
    </motion.div>
  );
}



