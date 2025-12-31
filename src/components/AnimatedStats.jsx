import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { FaProjectDiagram, FaUsers, FaGlobe, FaAward, FaChartLine, FaDatabase } from "react-icons/fa";

const stats = [
  {
    icon: <FaProjectDiagram />,
    value: 200,
    suffix: "+",
    label: "Projects Completed",
    description: "Enterprise GIS solutions delivered",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: <FaUsers />,
    value: 500,
    suffix: "+",
    label: "Happy Clients",
    description: "Organizations served globally",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: <FaGlobe />,
    value: 15,
    suffix: "+",
    label: "Countries",
    description: "International presence",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: <FaAward />,
    value: 100,
    suffix: "+",
    label: "Certifications",
    description: "Team certifications earned",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: <FaChartLine />,
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Average satisfaction rate",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: <FaDatabase />,
    value: 50,
    suffix: "+",
    label: "Team Members",
    description: "Expert professionals",
    color: "from-amber-500 to-yellow-500"
  }
];

function AnimatedNumber({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100
  });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  );
}

export default function AnimatedStats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 overflow-hidden">
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating Orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
          initial={{
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
            y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0,
          }}
          animate={{
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
            y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0,
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
        />
      ))}

      <div ref={containerRef} className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-blue-300 text-xs font-black uppercase tracking-[0.2em] mb-6">
            By The Numbers
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
            Our <span className="text-blue-400">Achievements</span>
          </h2>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Quantifying our impact and excellence in geospatial intelligence
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-white text-blue-900 rounded-xl font-black text-sm uppercase tracking-wider shadow-2xl"
          >
            Join Our Success Story
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}

function StatCard({ stat, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="relative group"
    >
      {/* Card */}
      <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all shadow-2xl overflow-hidden">
        
        {/* Gradient Overlay on Hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity`}
        />

        {/* Icon */}
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={isInView ? { rotate: 0, scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 200 }}
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-2xl mb-6 shadow-xl`}
        >
          {stat.icon}
        </motion.div>

        {/* Number */}
        <motion.div
          className="text-5xl md:text-6xl font-black text-white mb-2"
        >
          <AnimatedNumber value={stat.value} suffix={stat.suffix} />
        </motion.div>

        {/* Label */}
        <h3 className="text-xl font-black text-white mb-2">
          {stat.label}
        </h3>

        {/* Description */}
        <p className="text-blue-200 text-sm font-medium">
          {stat.description}
        </p>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
        />
      </div>
    </motion.div>
  );
}

