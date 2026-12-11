import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";
import { profile } from "../data";

const links = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Journey", id: "journey" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled || isOpen
          ? "bg-ink/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-16 md:h-20 text-white">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <span className="grid place-items-center h-10 w-10 rounded-xl bg-linear-to-br from-violet-500 to-cyan-400 font-display font-bold text-ink transition group-hover:rotate-6">
            {profile.initials}
          </span>
          <span className="font-display text-lg font-semibold tracking-wide hidden sm:block">
            Aditya <span className="text-violet-400">Raj</span>
          </span>
        </a>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {links.map((item) => (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                className={`transition-colors hover:text-white ${
                  active === item.id ? "text-white" : "text-gray-400"
                }`}
              >
                {item.name}
              </a>
              {active === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 -bottom-2 h-0.5 w-full rounded-full bg-linear-to-r from-violet-500 to-cyan-400"
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-violet-400/50 px-5 py-2 text-sm font-medium text-white transition hover:bg-violet-500/20 hover:border-violet-400"
          >
            <FaDownload className="text-xs" /> Resume
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-lg border border-white/10 text-lg"
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden px-5 pb-6 text-white"
          >
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 border-b border-white/5 font-medium ${
                    active === item.id ? "text-violet-400" : "text-gray-300"
                  }`}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-cyan-500 py-3 font-medium text-white"
              >
                <FaDownload className="text-xs" /> Download Resume
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
