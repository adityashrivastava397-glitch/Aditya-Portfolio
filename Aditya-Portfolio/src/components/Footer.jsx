import { motion } from "framer-motion";
import { profile, socials } from "../data";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-ink py-14">
    <div className="absolute w-72 h-72 bg-violet-600 opacity-10 blur-3xl rounded-full -bottom-24 left-10" />

    <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 text-center">
      <h2 className="font-display text-2xl font-bold text-white mb-3">
        {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
        <span className="gradient-text">{profile.name.split(" ")[2]}</span>
      </h2>
      <p className="mx-auto mb-8 max-w-md text-sm text-gray-400">
        Aspiring Software Engineer building clean, intelligent and
        performance-driven software.
      </p>

      <div className="flex justify-center gap-4 mb-8">
        {socials.map(({ name, url, icon: Icon }) => (
          <motion.a
            key={name}
            href={url}
            target={url.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={name}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.92 }}
            className="grid place-items-center h-11 w-11 rounded-full glass text-lg text-gray-300 transition hover:text-white hover:border-violet-400/60"
          >
            <Icon />
          </motion.a>
        ))}
      </div>

      <p className="text-xs text-gray-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
