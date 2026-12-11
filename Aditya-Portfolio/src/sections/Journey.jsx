import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap, FaAward } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import SpotCard from "../components/SpotCard";
import { timeline, certifications } from "../data";

const Journey = () => (
  <section id="journey" className="relative overflow-hidden bg-panel py-24 md:py-32">
    <div className="absolute right-10 top-40 h-80 w-80 rounded-full bg-violet-600 opacity-10 blur-3xl" />

    <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-10">
      <SectionHeading eyebrow="Experience & education" title="My" highlight="Journey" />

      {/* Timeline */}
      <div className="relative">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-linear-to-b from-violet-500 via-blue-400 to-transparent" />

        <div className="space-y-10">
          {timeline.map((item, index) => {
            const Icon = item.kind === "education" ? FaGraduationCap : FaBriefcase;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="relative pl-16"
              >
                <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full bg-linear-to-br from-violet-500 to-cyan-400 text-ink shadow-lg shadow-violet-600/30">
                  <Icon />
                </span>

                <SpotCard className="glass rounded-2xl p-6">
                  <span className="font-mono text-xs uppercase tracking-wider text-violet-400">
                    {item.period}
                  </span>
                  <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mb-4 text-sm text-gray-400">{item.org}</p>
                  <ul className="space-y-2 text-sm leading-relaxed text-gray-300">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </SpotCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certifications */}
      <h3 className="mb-8 mt-24 text-center font-display text-2xl font-bold text-white">
        Certifications & <span className="gradient-text">Achievements</span>
      </h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <SpotCard
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -5 }}
            className="glass flex items-start gap-4 rounded-2xl p-5"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300">
              <FaAward />
            </span>
            <div>
              <p className="font-medium leading-snug text-white">{c.title}</p>
              <p className="mt-1 text-sm text-gray-400">{c.issuer}</p>
            </div>
          </SpotCard>
        ))}
      </div>
    </div>
  </section>
);

export default Journey;
