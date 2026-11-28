import { motion } from "framer-motion";
import InAmigosLogo from "../assets/inAmigos.jpg";
import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";

const experiences = [
  {
    company: "InAmigos Foundation",
    role: "Web Developer Intern",
    duration: "2026",
    logo: InAmigosLogo,
    description: [
      "Developed and maintained responsive web pages using modern web technologies.",
      "Collaborated with team members to improve user experience and website performance.",
      "Integrated frontend components and implemented reusable UI elements.",
      "Participated in testing, debugging, and deployment of web applications.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-14">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            05 // Work History
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            Experience
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7 sm:p-9 hover:border-cyan-400/40 hover:shadow-[0_12px_40px_rgba(34,211,238,0.12)] transition-all duration-300"
            >
              {/* Left timeline accent */}
              <div className="absolute left-0 top-8 bottom-8 w-1 rounded-r-full bg-gradient-to-b from-cyan-400 to-purple-500" />

              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/8 to-purple-500/8 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

              <div className="relative flex flex-col sm:flex-row items-start gap-6 pl-2">
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="h-16 w-16 rounded-2xl object-cover border border-white/15 shadow-lg shrink-0"
                />

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-cyan-500/15 border border-cyan-400/25 text-cyan-300">
                      <FaCalendarAlt className="text-[11px]" />
                      {exp.duration}
                    </span>
                  </div>

                  <p className="mt-2 inline-flex items-center gap-2 text-slate-300 font-medium">
                    <FaBriefcase className="text-cyan-400 text-sm" />
                    {exp.company}
                  </p>

                  <ul className="mt-6 space-y-3 text-slate-300">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm sm:text-base leading-relaxed"
                      >
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
