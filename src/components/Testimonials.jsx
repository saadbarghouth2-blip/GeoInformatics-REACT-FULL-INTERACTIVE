import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Dr. Ahmed Hassan",
    position: "GIS Director",
    company: "Ministry of Transport",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "GeoInformatics transformed our land use planning workflows. Their enterprise GIS solutions reduced our processing time by 60% and enabled real-time decision-making across multiple transport corridors.",
    project: "El-Dabaa & Kalabsha Axis Projects"
  },
  {
    id: 2,
    name: "Sarah Al-Mansouri",
    position: "Environmental Compliance Manager",
    company: "Environmental Compliance Center (KSA)",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "The remote sensing and satellite monitoring capabilities they provided have revolutionized our environmental tracking. We can now monitor vast areas with precision and generate compliance reports automatically.",
    project: "West Upper Egypt Environmental Study"
  },
  {
    id: 3,
    name: "Eng. Mohamed Farid",
    position: "Infrastructure Planning Lead",
    company: "NUCA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "Their utility network GIS implementation across our new cities is exceptional. The automated QA/QC systems ensure data integrity, and the real-time dashboards give us complete visibility over our infrastructure assets.",
    project: "New Obour & Suez Cities Utility Networks"
  },
  {
    id: 4,
    name: "Khalid Al-Zahrani",
    position: "Project Manager",
    company: "Marafi Company",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "The smart reserve monitoring platform with IoT integration exceeded our expectations. The AI-driven conservation analytics help us make data-driven decisions for wildlife protection and habitat management.",
    project: "Tuwaik Reserve Smart Monitoring"
  },
  {
    id: 5,
    name: "Dr. Layla Ibrahim",
    position: "Spatial Data Analyst",
    company: "Golden Beach Village",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "Their 3D GIS modeling and terrain analysis were instrumental in our master planning. The visual development simulations helped stakeholders understand the impact of different scenarios before implementation.",
    project: "Golden Beach 3D Masterplan"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const currentTestimonial = testimonials[currentIndex];

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  return (
    <section className="relative py-32 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-900 dark:via-blue-950/20 dark:to-gray-900 transition-colors duration-500 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-6"
          >
            Client Success Stories
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6"
          >
            Trusted by <span className="text-blue-600">Industry Leaders</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            See how our geospatial solutions are transforming operations for government entities and private organizations across the Middle East.
          </motion.p>
        </div>

        {/* Main Testimonial Card */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -100 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-white dark:bg-gray-800 rounded-[3rem] p-12 md:p-16 shadow-2xl border border-gray-100 dark:border-gray-700">
                
                {/* Quote Icon */}
                <div className="absolute top-8 left-8 text-blue-600/20 dark:text-blue-400/20">
                  <FaQuoteLeft size={80} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Rating */}
                  <div className="flex gap-2 mb-8">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 fill-current" size={24} />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-12 leading-relaxed">
                    "{currentTestimonial.text}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <img
                        src={currentTestimonial.image}
                        alt={currentTestimonial.name}
                        className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-100 dark:ring-blue-900/50"
                      />
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800"></div>
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-gray-900 dark:text-white mb-1">
                        {currentTestimonial.name}
                      </h4>
                      <p className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-1">
                        {currentTestimonial.position}
                      </p>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        {currentTestimonial.company}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-2 italic">
                        {currentTestimonial.project}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-14 h-14 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-xl"
          >
            <FaArrowLeft size={18} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-14 h-14 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-xl"
          >
            <FaArrowRight size={18} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mb-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-blue-600 w-12 scale-110"
                  : "bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
              }`}
            />
          ))}
        </div>

        {/* All Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => goToTestimonial(index)}
              className={`p-6 rounded-2xl cursor-pointer transition-all ${
                index === currentIndex
                  ? "bg-blue-600 text-white shadow-2xl scale-105"
                  : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105"
              }`}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={index === currentIndex ? "text-yellow-300 fill-current" : "text-yellow-400 fill-current"}
                    size={14}
                  />
                ))}
              </div>
              <p className={`text-sm font-bold mb-4 line-clamp-3 ${index === currentIndex ? "text-white/90" : "text-gray-600 dark:text-gray-400"}`}>
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div>
                  <p className={`text-xs font-black ${index === currentIndex ? "text-white" : "text-gray-900 dark:text-white"}`}>
                    {testimonial.name}
                  </p>
                  <p className={`text-[10px] ${index === currentIndex ? "text-white/70" : "text-gray-500 dark:text-gray-500"}`}>
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

