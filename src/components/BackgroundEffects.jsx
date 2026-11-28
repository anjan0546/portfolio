import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const BackgroundEffects = () => {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 origin-left z-[60]"
      />

      {/* Fixed Atmospheric Canvas */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#060913]">
        {/* Architectural dot grid */}
        <div className="absolute inset-0 bg-dot-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

        {/* Ambient aurora orbs */}
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-cyan-500/12 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[560px] h-[560px] rounded-full bg-purple-600/12 blur-[140px]" />
        <div className="absolute -bottom-48 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[130px]" />

        {/* Interactive cursor spotlight */}
        <div
          className="hidden md:block fixed w-[640px] h-[640px] rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            left: mousePos.x - 320,
            top: mousePos.y - 320,
            background:
              "radial-gradient(circle, rgba(34, 211, 238, 0.07) 0%, rgba(59, 130, 246, 0.03) 35%, transparent 70%)",
          }}
        />
      </div>
    </>
  );
};

export default BackgroundEffects;
