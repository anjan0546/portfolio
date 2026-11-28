import { motion } from "framer-motion";
import { FaUsers, FaPlane } from "react-icons/fa";

const leadershipRoles = [
  {
    role: "Operations Head",
    org: "Samudra Arts Council",
    icon: <FaUsers />,
    accent: "cyan",
    description:
      "Managed club operations, coordinated events, and led execution teams to ensure successful event delivery.",
  },
  {
    role: "Campus Ambassador",
    org: "Air India",
    icon: <FaPlane />,
    accent: "purple",
    description:
      "Represented Air India among students, promoted initiatives, and engaged with campus communities.",
  },
];

const Leadership = () => {
  return (
    <section id="leadership" className="max-w-6xl mx-auto py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            04 // Leadership
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            Leadership &amp; Community
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {leadershipRoles.map((item) => (
            <motion.div
              key={item.role}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 hover:border-cyan-400/40 hover:shadow-[0_12px_35px_rgba(34,211,238,0.1)] transition-all duration-300"
            >
              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-start gap-5">
                <div
                  className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-xl border ${
                    item.accent === "cyan"
                      ? "bg-cyan-500/15 border-cyan-400/30 text-cyan-300"
                      : "bg-purple-500/15 border-purple-400/30 text-purple-300"
                  }`}
                >
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-mono text-cyan-300 mt-1 mb-4">
                    {item.org}
                  </p>
                  <p className="text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Leadership;
