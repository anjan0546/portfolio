import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaRobot,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiRedux,
  SiVercel,
  SiNumpy,
  SiPandas,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 />, category: "Frontend", color: "#E34F26" },
  { name: "CSS", icon: <FaCss3Alt />, category: "Frontend", color: "#1572B6" },
  { name: "JavaScript", icon: <FaJs />, category: "Frontend", color: "#F7DF1E" },
  { name: "React", icon: <FaReact />, category: "Frontend", color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, category: "Frontend", color: "#F8FAFC" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, category: "Frontend", color: "#38BDF8" },
  { name: "Redux", icon: <SiRedux />, category: "Frontend", color: "#9B6BFF" },
  { name: "Node.js", icon: <FaNodeJs />, category: "Backend & DB", color: "#5FA04E" },
  { name: "Express", icon: <SiExpress />, category: "Backend & DB", color: "#E2E8F0" },
  { name: "MongoDB", icon: <SiMongodb />, category: "Backend & DB", color: "#47A248" },
  { name: "PostgreSQL", icon: <SiPostgresql />, category: "Backend & DB", color: "#60A5FA" },
  { name: "Python", icon: <FaPython />, category: "Backend & DB", color: "#FFD43B" },
  { name: "NumPy", icon: <SiNumpy />, category: "AI & Tools", color: "#4DABCF" },
  { name: "Pandas", icon: <SiPandas />, category: "AI & Tools", color: "#E70488" },
  { name: "GitHub", icon: <FaGithub />, category: "AI & Tools", color: "#F8FAFC" },
  { name: "OpenAI", icon: <FaRobot />, category: "AI & Tools", color: "#10B981" },
  { name: "Vercel", icon: <SiVercel />, category: "AI & Tools", color: "#F8FAFC" },
];

const categories = ["All", "Frontend", "Backend & DB", "AI & Tools"];

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            02 // Tech Stack
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
            My Skills
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Technologies and tools I use to architect, automate, and ship modern
            applications.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    active ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/25 to-blue-500/25 border border-cyan-400/35 -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 flex flex-col items-center gap-3.5 hover:border-cyan-400/40 transition-colors duration-300"
              >
                {/* Radial hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${skill.color}22, transparent 70%)`,
                  }}
                />

                <div
                  className="text-4xl sm:text-5xl z-10 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>

                <div className="text-center z-10">
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {skill.name}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                    {skill.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
