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
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "React", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Redux", icon: <SiRedux /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Python", icon: <FaPython /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "OpenAI", icon: <FaRobot /> },
  { name: "Vercel", icon: <SiVercel /> },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-8 bg-gradient-to-b from-slate-950 to-slate-900"
    >
      <h2 className="text-5xl font-bold text-center text-white mb-4">
        My Skills
      </h2>

      <p className="text-center text-gray-400 mb-14">
        Technologies and tools I use to build modern applications.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border border-slate-800
              bg-white/5
              backdrop-blur-xl
              p-8
              flex flex-col
              items-center
              gap-4
              transition-all
              duration-500
              hover:-translate-y-3
              hover:border-cyan-400
              hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
            "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-cyan-500/10 to-purple-500/10" />

            <div className="text-6xl text-cyan-400 z-10 transition-transform duration-500 group-hover:scale-110">
              {skill.icon}
            </div>

            <p className="text-lg font-semibold text-white z-10">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;