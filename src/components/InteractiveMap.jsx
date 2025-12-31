import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaDirections, FaTimes } from "react-icons/fa";

const locations = [
  {
    id: 1,
    name: "Cairo Headquarters",
    address: "Giza, Cairo, Egypt",
    phone: "+20 2 1234 5678",
    email: "info@geoinformatics.com",
    coordinates: { x: 35, y: 55 }, // Percentage-based positioning
    projects: 150,
    teamSize: 35
  },
  {
    id: 2,
    name: "Regional Office - Riyadh",
    address: "Riyadh, Saudi Arabia",
    phone: "+966 11 234 5678",
    email: "ksa@geoinformatics.com",
    coordinates: { x: 65, y: 45 },
    projects: 80,
    teamSize: 15
  },
  {
    id: 3,
    name: "Partner Office - Dubai",
    address: "Dubai, UAE",
    phone: "+971 4 234 5678",
    email: "uae@geoinformatics.com",
    coordinates: { x: 75, y: 40 },
    projects: 45,
    teamSize: 8
  }
];

export default function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [hoveredLocation, setHoveredLocation] = useState(null);
  const mapRef = useRef(null);

  return (
    <section className="relative py-32 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-900 dark:via-gray-800 dark:to-blue-950/20 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-6">
            <FaMapMarkerAlt /> Global Presence
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
            Our <span className="text-blue-600">Locations</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Connect with us at any of our offices across the Middle East
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            ref={mapRef}
            className="relative bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 rounded-3xl p-8 h-[600px] overflow-hidden border-4 border-blue-200 dark:border-blue-900 shadow-2xl"
          >
            {/* Map Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 400 300">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Location Markers */}
            {locations.map((location) => (
              <LocationMarker
                key={location.id}
                location={location}
                isSelected={selectedLocation?.id === location.id}
                isHovered={hoveredLocation?.id === location.id}
                onSelect={() => setSelectedLocation(location)}
                onHover={() => setHoveredLocation(location)}
                onLeave={() => setHoveredLocation(null)}
              />
            ))}

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {locations.slice(0, -1).map((loc, i) => {
                const nextLoc = locations[i + 1];
                return (
                  <motion.line
                    key={`line-${i}`}
                    x1={`${loc.coordinates.x}%`}
                    y1={`${loc.coordinates.y}%`}
                    x2={`${nextLoc.coordinates.x}%`}
                    y2={`${nextLoc.coordinates.y}%`}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    className="text-blue-400/30"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                  />
                );
              })}
            </svg>
          </motion.div>

          {/* Location Details */}
          <div className="space-y-6">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedLocation(location)}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl p-6 cursor-pointer border-2 transition-all ${
                  selectedLocation?.id === location.id
                    ? "border-blue-600 shadow-2xl scale-105"
                    : "border-gray-200 dark:border-gray-700 hover:border-blue-400 shadow-lg hover:shadow-xl"
                }`}
              >
                {/* Selection Indicator */}
                {selectedLocation?.id === location.id && (
                  <motion.div
                    layoutId="selectedLocation"
                    className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-2xl -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">
                      {location.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">
                      {location.address}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <FaPhone size={12} />
                        <span className="font-bold">{location.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <FaEnvelope size={12} />
                        <span className="font-bold">{location.email}</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                        <div className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
                          Projects
                        </div>
                        <div className="text-lg font-black text-gray-900 dark:text-white">
                          {location.projects}+
                        </div>
                      </div>
                      <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg">
                        <div className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
                          Team
                        </div>
                        <div className="text-lg font-black text-gray-900 dark:text-white">
                          {location.teamSize}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Detailed Location Modal */}
        <AnimatePresence>
          {selectedLocation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLocation(null)}
              className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl"
              >
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-red-500 hover:text-white transition-all"
                >
                  <FaTimes />
                </button>

                <div className="mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-2xl mb-4">
                    <FaMapMarkerAlt />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
                    {selectedLocation.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    {selectedLocation.address}
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <FaPhone className="text-blue-600" />
                    <div>
                      <div className="text-xs font-black text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Phone
                      </div>
                      <div className="font-black text-gray-900 dark:text-white">
                        {selectedLocation.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <FaEnvelope className="text-blue-600" />
                    <div>
                      <div className="text-xs font-black text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Email
                      </div>
                      <div className="font-black text-gray-900 dark:text-white">
                        {selectedLocation.email}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={`mailto:${selectedLocation.email}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-xl font-black text-sm uppercase tracking-wider text-center"
                  >
                    Contact Us
                  </motion.a>
                  <motion.a
                    href={`https://maps.google.com/?q=${encodeURIComponent(selectedLocation.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-6 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-black text-sm uppercase tracking-wider text-center flex items-center justify-center gap-2"
                  >
                    <FaDirections /> Directions
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

function LocationMarker({ location, isSelected, isHovered, onSelect, onHover, onLeave }) {
  return (
    <motion.button
      className="absolute group"
      style={{
        left: `${location.coordinates.x}%`,
        top: `${location.coordinates.y}%`,
        transform: "translate(-50%, -50%)"
      }}
      onClick={onSelect}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.3 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Ripple Effect */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-full bg-blue-500"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      {/* Marker */}
      <motion.div
        className={`w-8 h-8 rounded-full border-4 border-white dark:border-gray-900 shadow-2xl ${
          isSelected || isHovered
            ? "bg-blue-600 scale-125"
            : "bg-blue-500"
        } transition-all`}
      >
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: -30 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs font-black rounded-lg whitespace-nowrap"
          >
            {location.name}
          </motion.div>
        )}
      </motion.div>
    </motion.button>
  );
}

