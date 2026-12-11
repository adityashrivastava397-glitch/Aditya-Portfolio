import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { FaArrowRight, FaDownload, FaMapMarkerAlt } from "react-icons/fa";
import { profile, socials } from "../data";

const Hero = () => {
  const [text] = useTypewriter({
    words: profile.titles,
    loop: true,
    typeSpeed: 70,
    deleteSpeed: 40,
    delaySpeed: 1600,
  });

  const [first, middle, last] = profile.name.split(" ");

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-ink pt-24 pb-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.35, 0.25] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-violet-600 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ repeat: Infinity, duration: 9 }}
        className="absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-cyan-500 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          {profile.openToWork && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs sm:text-sm text-gray-300"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </motion.div>
          )}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-sm sm:text-base text-violet-400 mb-3"
          >
            &lt;Hello World /&gt; I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.05] text-white"
          >
            {first} {middle}
            <br />
            <span className="gradient-text">{last}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-5 min-h-[2.25rem] font-display text-xl sm:text-3xl font-semibold text-gray-200"
          >
            {text}
            <Cursor cursorColor="#a78bfa" />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto lg:mx-0 mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-gray-400"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-9 flex flex-wrap justify-center lg:justify-start gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-cyan-500 px-7 py-3.5 font-medium text-white shadow-lg shadow-violet-600/30"
            >
              View Projects <FaArrowRight className="text-sm" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href={profile.resume}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-medium text-white transition hover:border-violet-400 hover:bg-white/5"
            >
              <FaDownload className="text-sm" /> Download Resume
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-5"
          >
            <div className="flex gap-3">
              {socials.map(({ name, url, icon: Icon }) => (
                <a
                  key={name}
                  href={url}
                  target={url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid h-11 w-11 place-items-center rounded-full glass text-lg text-gray-300 transition hover:-translate-y-1 hover:text-white hover:border-violet-400/60"
                >
                  <Icon />
                </a>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 text-sm text-gray-400">
              <FaMapMarkerAlt className="text-violet-400" /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* RIGHT — photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-tr from-violet-600 via-blue-500 to-cyan-400 opacity-40 blur-2xl" />
            <div className="relative rounded-[2rem] bg-linear-to-tr from-violet-500 via-blue-400 to-cyan-400 p-[3px]">
              <img
                src={profile.photo}
                alt={profile.name}
                className="aspect-square w-64 sm:w-80 lg:w-[24rem] rounded-[1.9rem] object-cover"
              />
            </div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -left-3 sm:-left-8 top-10 rounded-2xl glass px-4 py-2 font-mono text-xs sm:text-sm text-violet-300 shadow-xl"
            >
              {"</> Software Engineer"}
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -right-3 sm:-right-8 bottom-12 rounded-2xl glass px-4 py-2 font-mono text-xs sm:text-sm text-cyan-300 shadow-xl"
            >
              AI · ML · DSA
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/25 pt-2">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="h-2 w-1 rounded-full bg-violet-400"
          />
        </div>
      </a>
    </section>
  );
};

export default Hero;
