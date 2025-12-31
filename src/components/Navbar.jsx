import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Sun, Moon, Menu, X, ArrowRight, Zap } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Gallery", path: "/gallery" },
    { name: "Tech", path: "/technologies" },
    { name: "Why Us", path: "/about" },
    { name: "Training", path: "/training" },
    { name: "Blog", path: "/blog" },
    { name: "Team", path: "/team" },
    { name: "FAQ", path: "/faq" },
  ];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const dx = useSpring(mouseX, { damping: 20, stiffness: 300 });
  const dy = useSpring(mouseY, { damping: 20, stiffness: 300 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX - innerWidth / 2) / 30);
    mouseY.set((clientY - innerHeight / 2) / 30);
  };

  return (
    <header
      onMouseMove={handleMouseMove}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 flex items-center justify-center ${
        scrolled
          ? "h-20 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 shadow-sm"
          : "h-28 bg-transparent"
      }`}
    >
      <div className="max-w-[1920px] w-full mx-auto px-10 flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <motion.div
          style={{ x: dx, y: dy }}
          onClick={() => { navigate("/"); setOpen(false); }}
          className="flex items-center gap-4 cursor-pointer group shrink-0 pointer-events-auto"
        >
          <div className="relative h-11 w-11 overflow-hidden rounded-xl shadow-md bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <img
              src="assets/images/93227c_755d67bf670e44d78567525fdb27b6f1~mv2.avif"
              alt="Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white leading-none">
              Geo<span className="text-blue-600 dark:text-blue-400">Informatics</span>
            </span>
            <span className="text-[9px] font-medium tracking-[0.1em] text-gray-400 dark:text-gray-500 uppercase mt-1 leading-none">
              for Information Systems
            </span>
          </div>
        </motion.div>

        {/* NAVIGATION - Hidden on Mobile */}
        <nav className="hidden xl:flex items-center gap-1 bg-gray-50 dark:bg-gray-800/40 backdrop-blur-md p-1.5 rounded-2xl border border-gray-100 dark:border-gray-700/50">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `
                relative px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 rounded-xl
                ${isActive
                  ? "text-white"
                  : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"}
              `}
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-blue-600 dark:bg-blue-500 rounded-xl"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ACTIONS (Theme, Contact) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Theme Toggle Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          {/* Contact Button */}
          <motion.button
            whileHover={{ y: -2 }}
            onClick={() => navigate("/contact")}
            className="hidden lg:flex items-center gap-2 px-6 h-11 bg-blue-600 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-blue-600/20"
          >
            Contact <Zap size={12} fill="currentColor" />
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-blue-600 text-white"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 xl:hidden overflow-hidden shadow-2xl"
          >
            <div className="p-6 flex flex-col gap-2">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-bold uppercase tracking-tight transition-colors"
                >
                  {link.name}
                  <ArrowRight size={16} />
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}