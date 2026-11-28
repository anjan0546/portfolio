import { FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <p>© 2026 Mallala Anjan Punith. Crafted with React &amp; Tailwind CSS.</p>

        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-white transition">
            About
          </a>
          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
          <a
            href="#"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300 transition"
          >
            <FaArrowUp className="text-xs" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
