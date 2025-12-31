import { useEffect, useState, useRef } from "react";
import { FaProjectDiagram, FaClock, FaMapMarkedAlt, FaSmile } from "react-icons/fa";

const statsData = [
  { value: 10, label: "Years Experience", suffix: "+", icon: <FaClock size={36} /> },
  { value: 120, label: "Projects Delivered", suffix: "+", icon: <FaProjectDiagram size={36} /> },
  { value: 15, label: "GIS Technologies", suffix: "+", icon: <FaMapMarkedAlt size={36} /> },
  { value: 95, label: "Client Satisfaction", suffix: "%", icon: <FaSmile size={36} /> },
];

function Counter({ value, suffix, startCount }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCount) return;

    let start = 0;
    const duration = 1500;
    const increment = value / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value, startCount]);

  return (
    <span className="text-5xl font-extrabold text-white">{count}{suffix}</span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [startCount, setStartCount] = useState(false);

  // Observer to start counting on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStartCount(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800 dark:from-gray-800 dark:via-gray-900 dark:to-black transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {statsData.map((stat, i) => (
          <div
            key={i}
            className="relative overflow-hidden bg-white/10 dark:bg-gray-700/20 p-8 rounded-2xl shadow-lg transform hover:-translate-y-2 hover:scale-105 transition-all duration-500 cursor-pointer group"
          >
            {/* Decorative gradient circle */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 dark:bg-white/5 rounded-full blur-2xl animate-pulse"></div>

            {/* Icon */}
            <div className="mb-4 flex justify-center text-white group-hover:text-yellow-300 transition-colors duration-300">
              {stat.icon}
            </div>

            {/* Counter */}
            <Counter value={stat.value} suffix={stat.suffix} startCount={startCount} />

            {/* Label */}
            <p className="mt-2 text-lg font-medium text-white/90 group-hover:text-yellow-300 transition-colors duration-300">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
