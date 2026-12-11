import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import SpotCard from "../components/SpotCard";
import { projects } from "../data";

const Projects = () => (
  <section id="projects" className="relative overflow-hidden bg-ink py-24 md:py-32">
    <div className="absolute left-10 top-20 h-80 w-80 rounded-full bg-indigo-500 opacity-10 blur-3xl" />

    <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
      <SectionHeading eyebrow="Things I've built" title="Featured" highlight="Projects" />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <SpotCard
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass group flex flex-col rounded-3xl p-5 shadow-2xl"
            >
              {/* Preview */}
              <div
                className={`relative mb-6 grid h-44 place-items-center overflow-hidden rounded-2xl bg-linear-to-br ${project.gradient} border border-white/10`}
              >
                <div className="absolute inset-0 bg-grid opacity-60" />
                <Icon className="relative text-6xl text-white/90 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                <span className="absolute right-4 top-3 font-mono text-sm text-white/50">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-2 pb-2">
                <h3 className="mb-3 font-display text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-400">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white"
                  >
                    <FaGithub /> Source Code
                  </motion.a>
                  {project.live && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-white transition hover:border-violet-400"
                    >
                      <FaExternalLinkAlt className="text-xs" /> Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </SpotCard>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
