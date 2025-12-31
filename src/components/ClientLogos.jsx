import { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

const clients = [
  { name: "Ministry of Transport", logo: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=300&h=150&fit=crop" },
  { name: "NUCA", logo: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=300&h=150&fit=crop" },
  { name: "ECC KSA", logo: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=150&fit=crop" },
  { name: "Marafi Company", logo: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300&h=150&fit=crop" },
  { name: "Golden Beach", logo: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=300&h=150&fit=crop" },
  { name: "Regional Universities", logo: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=200&fit=crop" },
  { name: "Government Entities", logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=150&fit=crop" },
  { name: "Private Sector", logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=150&fit=crop" },
  { name: "Infrastructure", logo: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=300&h=150&fit=crop" },
  { name: "Smart Cities", logo: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=150&fit=crop" }
];

// Duplicate for seamless loop
const duplicatedClients = [...clients, ...clients];

export default function ClientLogos() {
  return (
    <section className="relative py-20 bg-white dark:bg-gray-900 overflow-hidden border-y-4 border-gray-100 dark:border-gray-800">
      
      {/* Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-4"
        >
          Trusted Partners
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white"
        >
          Trusted by Industry Leaders
        </motion.h3>
      </div>

      {/* Scrolling Logos */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />

        {/* Scrolling Container */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-12"
            animate={{
              x: [0, -240 * clients.length]
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear"
              }
            }}
          >
            {duplicatedClients.map((client, index) => (
              <LogoItem key={`${client.name}-${index}`} client={client} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Reverse Scrolling Row */}
      <div className="relative mt-8">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-12"
            animate={{
              x: [-240 * clients.length, 0]
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear"
              }
            }}
          >
            {duplicatedClients.map((client, index) => (
              <LogoItem key={`reverse-${client.name}-${index}`} client={client} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LogoItem({ client }) {
  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -5 }}
      className="flex-shrink-0 w-48 h-24 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-600 transition-all px-6"
    >
      <img
        src={client.logo}
        alt={client.name}
        className="max-w-full max-h-full object-cover rounded-lg opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
      />
    </motion.div>
  );
}

