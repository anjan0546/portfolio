import { motion } from "framer-motion";
import { FaGraduationCap, FaRocket, FaLayerGroup } from "react-icons/fa";

const highlights = [
  "React & Next.js",
  "Node.js & Flask",
  "MongoDB & PostgreSQL",
  "Gemini API & n8n",
  "Vercel & Render",
];

const About = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            01 // Introduction
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 text-white">
            About Me
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Bio Card */}
          <div className="lg:col-span-2 group relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 sm:p-10 hover:border-cyan-400/35 transition-all duration-300">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative space-y-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              <p>
                I&apos;m{" "}
                <span className="text-white font-semibold">
                  Mallala Anjan Punith
                </span>
                , a Computer Science student at{" "}
                <span className="text-cyan-300 font-medium">BITS Pilani</span>{" "}
                and <span className="text-cyan-300 font-medium">NIAT</span>{" "}
                passionate about Full Stack Development, AI Automation, and
                building products that solve real-world problems.
              </p>

              <p>
                I have built multiple deployed applications using{" "}
                <span className="text-white font-medium">React</span>,{" "}
                <span className="text-white font-medium">Node.js</span>,{" "}
                <span className="text-white font-medium">Flask</span>,{" "}
                <span className="text-white font-medium">MongoDB</span>,{" "}
                <span className="text-white font-medium">Gemini API</span>, and
                cloud platforms like Vercel and Render.
              </p>

              <p>
                Apart from development, I serve as{" "}
                <span className="text-purple-300 font-medium">
                  Operations Head of Samudra
                </span>{" "}
                and{" "}
                <span className="text-purple-300 font-medium">
                  Air India Campus Ambassador
                </span>
                , where I actively contribute to leadership, event management,
                and student engagement.
              </p>
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Side Bento Cards */}
          <div className="flex flex-col gap-6">
            <div className="flex-1 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-7 hover:border-blue-400/35 transition-all duration-300">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-blue-400 text-lg mb-4">
                <FaGraduationCap />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Education &amp; Focus
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Pursuing Computer Science at{" "}
                <span className="text-slate-200 font-medium">
                  BITS Pilani &amp; NIAT
                </span>
                , combining strong CS fundamentals with hands-on product
                engineering.
              </p>
            </div>

            <div className="flex-1 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-7 hover:border-purple-400/35 transition-all duration-300">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-400 text-lg mb-4">
                <FaRocket />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                What I Build
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                End-to-end web apps, SaaS dashboards, and{" "}
                <span className="text-slate-200 font-medium">
                  AI-powered automation pipelines
                </span>{" "}
                designed for speed, clarity, and impact.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10 border border-white/10 backdrop-blur-xl p-6 flex items-center gap-4">
              <div className="w-11 h-11 shrink-0 rounded-2xl bg-white/10 flex items-center justify-center text-cyan-300 text-lg">
                <FaLayerGroup />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  Mindset
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Ship fast, iterate thoughtfully, design with intent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
