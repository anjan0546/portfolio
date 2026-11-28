import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCopy,
  FaCheck,
  FaPaperPlane,
} from "react-icons/fa";

const EMAIL = "anjan.punith15187@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`,
      "_blank",
      "noreferrer"
    );
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="max-w-5xl mx-auto py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            06 // Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Contact Me
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto">
            I&apos;m open to internships, collaborations, and exciting
            opportunities. Drop a message or connect directly.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Direct Channels & Copy Email */}
          <div className="md:col-span-2 flex flex-col justify-between gap-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-7">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Direct Channels
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Copy my email with one click or reach out on social platforms.
              </p>

              {/* Copy Email Box */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 transition text-left cursor-pointer group"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    {EMAIL}
                  </p>
                </div>
                <span className="shrink-0 w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-500/25 transition">
                  {copied ? <FaCheck /> : <FaCopy />}
                </span>
              </button>

              {copied && (
                <p className="text-xs font-mono text-emerald-400 mt-2">
                  Copied to clipboard!
                </p>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <a
                href="https://github.com/anjan0546"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-slate-200 hover:border-cyan-400/40 hover:text-white transition"
              >
                <span className="flex items-center gap-3 font-medium text-sm">
                  <FaGithub className="text-lg text-cyan-400" />
                  GitHub
                </span>
                <span className="text-xs font-mono text-slate-400">
                  @anjan0546
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/mallala-anjan-punith-a3254b318/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-slate-200 hover:border-blue-400/40 hover:text-white transition"
              >
                <span className="flex items-center gap-3 font-medium text-sm">
                  <FaLinkedin className="text-lg text-blue-400" />
                  LinkedIn
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Connect
                </span>
              </a>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-slate-200 hover:border-purple-400/40 hover:text-white transition"
              >
                <span className="flex items-center gap-3 font-medium text-sm">
                  <FaEnvelope className="text-lg text-purple-400" />
                  Gmail
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Compose
                </span>
              </a>
            </div>
          </div>

          {/* Quick Message Composer */}
          <form
            onSubmit={handleSendMessage}
            className="md:col-span-3 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Send a Quick Note
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Fill this out and it will open a pre-filled draft in Gmail ready
                to send.
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-2xl bg-slate-950/70 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Anjan, I'd love to collaborate on..."
                    className="w-full px-4 py-3 rounded-2xl bg-slate-950/70 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 transition resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              {sent ? (
                <span className="text-sm font-mono text-emerald-400">
                  Gmail draft opened!
                </span>
              ) : (
                <span className="text-xs text-slate-500">
                  Usually replies within 24 hours.
                </span>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/20 hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
              >
                <FaPaperPlane className="text-xs" />
                Send via Gmail
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
