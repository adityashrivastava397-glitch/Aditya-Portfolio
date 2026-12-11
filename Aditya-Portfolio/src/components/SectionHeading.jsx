import { motion } from "framer-motion";

const SectionHeading = ({ eyebrow, title, highlight, align = "center" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7 }}
    className={`mb-14 ${align === "center" ? "text-center" : "text-left"}`}
  >
    <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-violet-400 mb-3">
      {eyebrow}
    </p>
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
      {title} <span className="gradient-text">{highlight}</span>
    </h2>
    <div
      className={`mt-5 h-1 w-16 rounded-full bg-linear-to-r from-violet-500 to-cyan-400 ${
        align === "center" ? "mx-auto" : ""
      }`}
    />
  </motion.div>
);

export default SectionHeading;
