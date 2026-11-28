import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa";

const roles = [
  "Full Stack Developer",
  "AI Automation Builder",
  "MERN & Next.js Engineer",
  "Product-Focused CS Student",
];

const AnimatedCounter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs sm:text-sm text-slate-300 mb-8 shadow-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          Open to Internships &amp; Collaborations
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.08]"
        >
          <span className="block text-white/95">Hi, I&apos;m</span>
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
            Mallala Anjan Punith
          </span>
        </motion.h1>

        {/* Animated Role Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-6 h-9 flex items-center justify-center overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={roles[roleIndex]}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-base sm:text-xl text-cyan-300/90 tracking-wide"
            >
              &lt; {roles[roleIndex]} /&gt;
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-5 text-base sm:text-lg md:text-xl text-slate-300/90 max-w-2xl mx-auto leading-relaxed"
        >
          Specializing in <span className="text-white font-medium">React</span>,{" "}
          <span className="text-white font-medium">Node.js</span>,{" "}
          <span className="text-white font-medium">Flask</span>, and{" "}
          <span className="text-white font-medium">AI Automation</span>. Building
          scalable applications, intelligent workflows, and real-world products.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Explore Projects
            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 text-slate-100 font-semibold backdrop-blur-md hover:bg-white/[0.1] hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-200"
          >
            Let&apos;s Connect
          </a>
        </motion.div>

        {/* Social Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="flex justify-center gap-4 mt-8"
        >
          <a
            href="https://github.com/anjan0546"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <FaGithub className="text-xl" />
            <span className="text-sm font-medium hidden sm:inline">GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/mallala-anjan-punith-a3254b318/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/50 hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <FaLinkedin className="text-xl" />
            <span className="text-sm font-medium hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=anjan.punith15187@gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
            className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-purple-400/50 hover:bg-purple-500/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <FaEnvelope className="text-xl" />
            <span className="text-sm font-medium hidden sm:inline">Email</span>
          </a>
        </motion.div>

        {/* Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto mt-14"
        >
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-4 sm:p-5 hover:border-cyan-400/35 transition-colors">
            <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400">
              <AnimatedCounter target={8} suffix="+" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Projects Shipped
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-4 sm:p-5 hover:border-purple-400/35 transition-colors">
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-400">
              <AnimatedCounter target={2} />
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Leadership Roles
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-4 sm:p-5 hover:border-blue-400/35 transition-colors">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-400">
              <AnimatedCounter target={1000} suffix="+" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Hours Coding
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
        className="mt-14 inline-flex flex-col items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest">
          Scroll
        </span>
        <FaChevronDown className="text-xs" />
      </motion.a>
    </section>
  );
};

export default Hero;
