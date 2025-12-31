import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaAward, FaShieldAlt, FaRocket, FaUsersCog, 
  FaMicrochip, FaChartLine, FaCloud, FaHandshake,
  FaCompass, FaCheck, FaLocationArrow
} from 'react-icons/fa';

const whyChooseUs = [
  { 
    title: "Domain Authority", 
    icon: <FaAward />, 
    highlight: "Industry Leadership",
    desc: "We don't just use GIS tools; we architect them. Our team holds specialized certifications and decades of experience in solving complex spatial challenges for global enterprises.", 
    tags: ["Certified Experts", "Proven Track Record", "Technical Leadership"] 
  },
  { 
    title: "Mission-Critical Security", 
    icon: <FaShieldAlt />, 
    highlight: "Sovereign Data Protection",
    desc: "Your spatial data is a strategic asset. We implement military-grade encryption and strict governance protocols to ensure your information remains secure and compliant.", 
    tags: ["ISO Compliant", "End-to-End Encryption", "Data Sovereignty"] 
  },
  { 
    title: "Next-Gen GeoAI", 
    icon: <FaMicrochip />, 
    highlight: "Automated Intelligence",
    desc: "Move beyond manual mapping. We integrate Machine Learning and Computer Vision to automate feature extraction, saving thousands of manual labor hours.", 
    tags: ["Deep Learning", "Automated Workflows", "Feature Extraction"] 
  },
  { 
    title: "Scalable Infrastructure", 
    icon: <FaCloud />, 
    highlight: "Cloud-Native Excellence",
    desc: "Whether it's on-premise or cloud-native (AWS/Azure), our solutions are built to scale effortlessly as your data grows from gigabytes to petabytes.", 
    tags: ["Auto-Scaling", "Cloud Migration", "High Availability"] 
  },
  { 
    title: "Real-Time Analytics", 
    icon: <FaChartLine />, 
    highlight: "Predictive Insights",
    desc: "Transform static maps into living dashboards. We provide real-time spatial analytics that allow you to predict trends and respond to emergencies instantly.", 
    tags: ["Live Dashboards", "Predictive Modeling", "IoT Integration"] 
  },
  { 
    title: "Rapid Deployment", 
    icon: <FaRocket />, 
    highlight: "Agile Implementation",
    desc: "Time is money. Our modular development approach ensures that you get your core GIS functionality up and running in weeks, not months.", 
    tags: ["Agile Sprints", "Modular Design", "Fast ROI"] 
  },
  { 
    title: "Capacity Building", 
    icon: <FaUsersCog />, 
    highlight: "Knowledge Transfer",
    desc: "We don't just deliver a product; we empower your people. Our comprehensive training programs ensure your team can manage the system independently.", 
    tags: ["Staff Training", "Technical Support", "Workshops"] 
  },
  { 
    title: "Tailored Partnership", 
    icon: <FaHandshake />, 
    highlight: "Client-Centric Success",
    desc: "Every project is unique. We offer flexible engagement models and dedicated support engineers who understand your specific industry requirements.", 
    tags: ["Custom Solutions", "24/7 Support", "Strategic Partner"] 
  }
];

// أنميشن الخلفية المطور (Spatial Particles)
const ParticleBackground = () => (
  <div className="absolute inset-0 pointer-events-none">
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-blue-500/40 rounded-full"
        initial={{ x: Math.random() * 100 + "%", y: Math.random() * 100 + "%" }}
        animate={{ 
          y: [null, "-100%"],
          opacity: [0, 1, 0]
        }}
        transition={{ 
          duration: Math.random() * 10 + 10, 
          repeat: Infinity, 
          ease: "linear",
          delay: Math.random() * 10 
        }}
      />
    ))}
  </div>
);

export default function WhyChooseUsFinal() {
  return (
    <section className="relative min-h-screen bg-[#fcfdfe] dark:bg-[#020617] py-32 overflow-hidden font-sans transition-colors duration-500">
      
      <ParticleBackground />
      
      {/* Background Matrix Grid */}
      <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1]" 
           style={{ backgroundImage: `linear-gradient(#2563eb 1.5px, transparent 1.5px), linear-gradient(90deg, #2563eb 1.5px, transparent 1.5px)`, backgroundSize: '80px 80px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-56">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-700 font-black text-xs uppercase tracking-[0.6em] block mb-6">Strategic Advantage</span>
            <h2 className="text-5xl md:text-8xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-[0.85]">
              WHY <span className="text-blue-700 italic">PARTNER</span> <br /> WITH US?
            </h2>
            <div className="flex justify-center gap-4 mt-12">
               {[...Array(3)].map((_, i) => (
                 <motion.div 
                    key={i}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="w-12 h-1 bg-blue-700 rounded-full" 
                 />
               ))}
            </div>
          </motion.div>
        </div>

        {/* The 8-Card Grid Architecture */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
          
          {/* Central Connecting Spine with Pulse */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-blue-700/50 to-transparent hidden md:block -translate-x-1/2">
             <motion.div 
               animate={{ top: ["0%", "100%"] }}
               transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
               className="absolute w-full h-20 bg-gradient-to-b from-transparent via-blue-400 to-transparent"
             />
          </div>
          
          {/* Central Interactive Compass */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 border border-blue-700/30 rounded-full flex items-center justify-center"
            >
              <div className="w-12 h-12 bg-blue-700 text-white rounded-xl flex items-center justify-center shadow-2xl">
                <FaCompass className="text-xl" />
              </div>
            </motion.div>
          </div>

          {whyChooseUs.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: isLeft ? -80 : 80, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative bg-white/70 dark:bg-slate-900/40 backdrop-blur-2xl p-14 rounded-[4rem] border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-blue-600/10 transition-all duration-700 group
                ${isLeft ? 'md:mr-10' : 'md:ml-10'}`}
              >
                {/* Feature Header */}
                <div className="flex items-center gap-8 mb-10">
                  <div className="relative">
                    <div className="w-20 h-20 bg-slate-950 dark:bg-blue-700 text-white rounded-[2rem] flex items-center justify-center text-4xl group-hover:rotate-[360deg] transition-transform duration-1000 shadow-2xl">
                      {item.icon}
                    </div>
                    {/* Floating decoration icon */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-[10px] text-white border-4 border-white dark:border-[#020617]">
                       <FaLocationArrow />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-slate-950 dark:text-white uppercase tracking-tighter leading-none">{item.title}</h3>
                    <p className="text-blue-700 dark:text-blue-400 text-[11px] font-black uppercase tracking-[0.4em] mt-3 flex items-center gap-2">
                      <FaCheck className="text-[9px]" /> {item.highlight}
                    </p>
                  </div>
                </div>

                {/* Robust Description */}
                <p className="text-slate-800 dark:text-slate-300 text-lg font-bold leading-relaxed mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.desc}
                </p>

                {/* Highlight Bullets */}
                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 dark:border-white/10 pt-10">
                  {item.tags.map((tag, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 text-[10px] font-black text-slate-900 dark:text-slate-400 uppercase tracking-[0.25em]"
                    >
                      <div className="w-2.5 h-2.5 bg-blue-700 rounded-sm rotate-45" />
                      {tag}
                    </motion.div>
                  ))}
                </div>

                {/* Watermark Number */}
                <span className="absolute bottom-10 right-14 text-8xl font-black text-slate-950/[0.03] dark:text-white/[0.03] pointer-events-none tracking-tighter italic">
                  {idx + 1}
                </span>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[4rem] -z-10" />
              </motion.div>
            );
          })}
        </div>

        {/* Section End Marker */}
        <div className="mt-56 flex flex-col items-center">
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-700 to-transparent" />
            <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.8em] text-center">
               End of Strategic Overview • Moving to Solutions
            </p>
        </div>

      </div>
    </section>
  );
}