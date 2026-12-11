import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import SpotCard from "../components/SpotCard";
import { profile, socials, contactSubjects, defaultMessage } from "../data";

// Optional: add these in a .env file to send mail directly through EmailJS.
// Without them, the form opens the visitor's email app with everything pre-filled.
const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
  import.meta.env;
const emailJsReady =
  VITE_EMAILJS_SERVICE_ID && VITE_EMAILJS_TEMPLATE_ID && VITE_EMAILJS_PUBLIC_KEY;

const initialForm = {
  from_name: "",
  from_email: "",
  subject: contactSubjects[0],
  message: defaultMessage,
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-violet-400 focus:bg-white/10";

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (emailJsReady) {
      setStatus({ state: "sending", text: "Sending your message…" });
      try {
        await emailjs.send(
          VITE_EMAILJS_SERVICE_ID,
          VITE_EMAILJS_TEMPLATE_ID,
          { ...form, to_email: profile.email, reply_to: form.from_email },
          VITE_EMAILJS_PUBLIC_KEY
        );
        setStatus({ state: "success", text: "Message sent successfully! I'll get back to you soon." });
        setForm(initialForm);
      } catch {
        setStatus({
          state: "error",
          text: `Couldn't send the message. Please email me at ${profile.email}.`,
        });
      }
      return;
    }

    // Fallback: open the visitor's email client with a pre-filled draft
    const body = `${form.message}\n\n— ${form.from_name}\n${form.from_email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus({
      state: "success",
      text: "Your email app should open with the message ready — just press send.",
    });
  };

  const details = [
    { icon: FaEnvelope, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: FaPhoneAlt, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: FaMapMarkerAlt, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="absolute right-20 top-10 h-80 w-80 rounded-full bg-cyan-500 opacity-10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <SectionHeading eyebrow="Let's connect" title="Contact" highlight="Me" />

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <p className="leading-relaxed text-gray-400">
              Have a job, internship or project in mind? Send me a message — I&apos;d love to hear
              from you.
            </p>

            {details.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <SpotCard className="glass flex items-center gap-4 rounded-2xl p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-gray-500">{label}</p>
                    <p className="break-words text-gray-100">{value}</p>
                  </div>
                </SpotCard>
              );
              return href ? (
                <a key={label} href={href} className="block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}

            <div className="flex gap-3 pt-2">
              {socials
                .filter((s) => s.url.startsWith("http"))
                .map(({ name, url, icon: Icon }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="grid h-11 w-11 place-items-center rounded-full glass text-lg text-gray-300 transition hover:-translate-y-1 hover:text-white hover:border-violet-400/60"
                  >
                    <Icon />
                  </a>
                ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass space-y-6 rounded-3xl p-6 shadow-2xl sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="from_name" className="mb-2 block text-sm text-gray-300">
                  Full Name
                </label>
                <input
                  id="from_name"
                  type="text"
                  name="from_name"
                  value={form.from_name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="from_email" className="mb-2 block text-sm text-gray-300">
                  Email Address
                </label>
                <input
                  id="from_email"
                  type="email"
                  name="from_email"
                  value={form.from_email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-sm text-gray-300">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className={`${inputClass} [&>option]:bg-[#0d0f1a]`}
              >
                {contactSubjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-gray-300">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={status.state === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-cyan-500 py-3.5 font-medium text-white shadow-lg shadow-violet-600/30 disabled:opacity-60"
            >
              <FaPaperPlane className="text-sm" /> Send Message
            </motion.button>

            {status.text && (
              <p
                role="status"
                className={`text-center text-sm ${
                  status.state === "error" ? "text-rose-400" : "text-emerald-400"
                }`}
              >
                {status.text}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
