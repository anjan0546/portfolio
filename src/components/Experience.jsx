import InAmigosLogo from "../assets/inamigos.jpg";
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
    <section className="py-24 px-8 bg-slate-950 text-white">
      <h2 className="text-5xl font-bold text-center mb-14">
        Experience
      </h2>

      <div className="max-w-5xl mx-auto">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20"
          >
            {/* Gradient effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start gap-6">
              <img
                src={exp.logo}
                alt={exp.company}
                className="h-16 w-16 rounded-2xl object-cover border border-slate-700"
              />

              <div className="flex-1">
                <h3 className="text-3xl font-bold">
                  {exp.role}
                </h3>

                <div className="mt-3 flex flex-wrap gap-4 text-slate-400">
                  <p className="flex items-center gap-2">
                    <FaBriefcase />
                    {exp.company}
                  </p>

                  <p className="flex items-center gap-2">
                    <FaCalendarAlt />
                    {exp.duration}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-slate-300">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-cyan-400">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;