import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import SpotCard from "../components/SpotCard";
import { skills, skillTabs } from "../data";

const Skills = () => {
  const [tab, setTab] = useState("All");
  const visible = tab === "All" ? skills : skills.filter((s) => s.tags.includes(tab));

  return (
    <section id="skills" className="relative overflow-hidden bg-panel py-24 md:py-32">
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-cyan-500 opacity-10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading eyebrow="What I work with" title="My" highlight="Skills" />

        {/* Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {skillTabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className="relative rounded-full px-5 py-2 text-sm font-medium text-gray-300 transition hover:text-white"
            >
              {tab === t && (
                <motion.span
                  layoutId="skill-tab"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-linear-to-r from-violet-600 to-cyan-500"
                />
              )}
              {tab !== t && <span className="absolute inset-0 rounded-full border border-white/10" />}
              <span className={`relative ${tab === t ? "text-white" : ""}`}>{t}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((skill) => {
              const Icon = skill.icon;
              return (
                <SpotCard
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -6 }}
                  className="glass group rounded-2xl p-5 sm:p-7"
                >
                  <div
                    className="mb-4 grid h-12 w-12 place-items-center rounded-xl text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    style={{ background: `${skill.color}22`, color: skill.color }}
                  >
                    <Icon />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-gray-400">{skill.desc}</p>
                </SpotCard>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
