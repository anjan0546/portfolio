import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaTimes,
  FaStar,
  FaExpandAlt,
  FaLock,
} from "react-icons/fa";

import resumex from "../assets/projects/ResumeX.png";
import rolefinder from "../assets/projects/RoleFinder.png";
import automation from "../assets/projects/automation.png";
import taskmanager from "../assets/projects/taskmanager.png";
import loanlens from "../assets/projects/Loanlens.png";
import NeuroBizAI from "../assets/projects/NeuroBizAI.png";
import DevProof from "../assets/projects/DevProof.png";
import shoplite from "../assets/projects/ShopLite.png";

const projects = [
  {
    title: "ShopLite",
    category: "Full Stack",
    featured: true,
    image: shoplite,
    description:
      "A full-stack MERN e-commerce platform featuring secure JWT authentication, product search and filtering, shopping cart, checkout, order management, seller functionality, and an admin dashboard.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
    ],
    github: "https://github.com/anjan0546/ShopLite",
    live: "https://shop-lite-eta.vercel.app/",
  },
  {
    title: "NeuroBiz AI",
    category: "AI & Automation",
    featured: true,
    image: NeuroBizAI,
    description:
      "AI-powered business intelligence platform for analyzing business data and generating actionable insights.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API"],
    github: "https://github.com/knitsri/NeuroBiz-AI/tree/main/src",
    live: "https://neurobiz-ai.onrender.com/owner/dashboard",
  },
  {
    title: "DevProof",
    category: "Full Stack",
    featured: true,
    image: DevProof,
    description:
      "An AI-powered developer portfolio platform where users can authenticate with GitHub, select their best repositories, and generate a shareable public profile.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Tailwind CSS"],
    github: "https://github.com/anjan0546/dev-proof",
    live: "https://dev-proof-eight.vercel.app/",
  },
  {
    title: "ResumeX",
    category: "AI & Automation",
    image: resumex,
    description:
      "AI-powered resume analyzer with ATS scoring, skill detection, PDF parsing, and personalized feedback.",
    tech: ["React", "Vite", "JavaScript", "PDF Parsing"],
    github: "https://github.com/anjan0546/ResumeX",
    live: "https://resume-x-peach.vercel.app/",
  },
  {
    title: "RoleFinder",
    category: "Full Stack",
    image: rolefinder,
    description:
      "Matches user skills to suitable career paths using custom scoring algorithms.",
    tech: ["Node.js", "Express.js", "MongoDB", "React"],
    github: "https://github.com/anjan0546/RoleFinder-app",
    live: "https://meek-cat-705d78.netlify.app/",
  },
  {
    title: "AI Job Automation",
    category: "AI & Automation",
    image: automation,
    description:
      "Automated job discovery system using Gemini API, RSS feeds, and n8n workflows.",
    tech: ["n8n", "Gemini API", "Google Sheets", "RSS Feeds"],
    github: null,
    live: "https://lnkd.in/gNxYgnRv",
  },
  {
    title: "MERN Task Manager",
    category: "Full Stack",
    image: taskmanager,
    description:
      "Full-stack task management platform with JWT authentication and protected routes.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/anjan0546/mern-task-manager",
    live: "https://mern-task-manager-ozs9.vercel.app/",
  },
  {
    title: "LoanLens",
    category: "Frontend & Tools",
    image: loanlens,
    description:
      "Premium EMI and Loan Comparison Calculator with interactive financial insights, animated visualizations, loan comparison tools, and responsive modern UI.",
    tech: ["HTML", "CSS", "JavaScript", "Antigravity AI"],
    github: "https://github.com/anjan0546/loanlens-emi-calculator",
    live: "https://soft-tartufo-f8cd9c.netlify.app/",
  },
];

const filterTabs = ["All", "Full Stack", "AI & Automation", "Frontend & Tools"];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            03 // Selected Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Click any project card to inspect details, tech stack, and live
            deployments.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/25 to-purple-500/25 border border-cyan-400/35 -z-10"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer relative flex flex-col overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-cyan-400/45 hover:shadow-[0_12px_40px_rgba(34,211,238,0.12)] transition-all duration-300"
              >
                {/* Image Wrapper */}
                <div className="relative h-60 overflow-hidden bg-slate-900/80 border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-transparent opacity-80" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-950/75 border border-white/15 text-slate-200 backdrop-blur-md">
                      {project.category}
                    </span>

                    {project.featured && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-amber-500/90 to-orange-500/90 text-slate-950 shadow-lg">
                        <FaStar className="text-[10px]" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Hover expand hint */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-white/15 text-xs font-medium text-cyan-300 backdrop-blur-md">
                      <FaExpandAlt className="text-[10px]" />
                      Inspect
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-300/90 text-sm sm:text-base mt-3 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mt-5 mb-6">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-cyan-300/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div
                    className="mt-auto pt-4 border-t border-white/10 flex items-center gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-sm font-medium text-white hover:bg-white/[0.12] hover:border-white/25 transition"
                      >
                        <FaGithub />
                        Code
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/8 text-sm font-medium text-slate-500 cursor-default">
                        <FaLock className="text-xs" />
                        Workflow
                      </span>
                    )}

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 hover:brightness-110 transition"
                    >
                      Live Demo
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-950/95 border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/15 text-slate-200 hover:text-white hover:bg-black/80 flex items-center justify-center transition cursor-pointer"
              >
                <FaTimes />
              </button>

              <div className="relative h-64 sm:h-80 w-full overflow-hidden border-b border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                    {selectedProject.category}
                  </span>
                  {selectedProject.featured && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 border border-amber-400/30 text-amber-300">
                      <FaStar className="text-[10px]" />
                      Featured Project
                    </span>
                  )}
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">
                  {selectedProject.title}
                </h3>

                <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-6">
                  {selectedProject.description}
                </p>

                <div className="mb-8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-mono text-cyan-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-5 border-t border-white/10">
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.07] border border-white/15 text-white font-medium hover:bg-white/[0.14] transition"
                    >
                      <FaGithub />
                      View Repository
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-slate-400 font-medium">
                      <FaLock className="text-xs" />
                      Private Automation Workflow
                    </span>
                  )}

                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
                  >
                    Open Live Demo
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
