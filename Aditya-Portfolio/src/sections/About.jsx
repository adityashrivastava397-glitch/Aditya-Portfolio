import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import {
  FaUser,
  FaMapMarkerAlt,
  FaCode,
  FaGraduationCap,
  FaEnvelope,
  FaBullseye,
} from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import SpotCard from "../components/SpotCard";
import { profile, stats } from "../data";

const Counter = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

const info = [
  { icon: FaUser, label: "Name", value: profile.name },
  { icon: FaCode, label: "Role", value: profile.role },
  { icon: FaGraduationCap, label: "Education", value: profile.education },
  { icon: FaMapMarkerAlt, label: "Location", value: profile.location },
  { icon: FaEnvelope, label: "Email", value: profile.email },
  { icon: FaBullseye, label: "Focus", value: "AI / ML · DSA · Software Development" },
];

const About = () => (
  <section id="about" className="relative overflow-hidden bg-ink py-24 md:py-32">
    <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-600 opacity-10 blur-3xl" />

    <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
      <SectionHeading eyebrow="Get to know me" title="About" highlight="Me" />

      <div className="grid items-start gap-12 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          {profile.about.map((p, i) => (
            <p
              key={i}
              className={`mb-5 leading-relaxed ${
                i === 0 ? "text-lg text-gray-200" : "text-gray-400"
              }`}
            >
              {p}
            </p>
          ))}

          <div className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <SpotCard key={s.label} className="glass rounded-2xl p-5 text-center">
                <p className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs sm:text-sm text-gray-400">{s.label}</p>
              </SpotCard>
            ))}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-6 sm:p-8 shadow-2xl"
        >
          <h3 className="mb-6 font-display text-xl font-semibold text-white">
            Quick <span className="gradient-text">Info</span>
          </h3>
          <ul className="space-y-5">
            {info.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-gray-500">{label}</p>
                  <p className="break-words text-gray-200">{value}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
