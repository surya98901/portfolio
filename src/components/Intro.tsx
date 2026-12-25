import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const INTRO_STATUS = ["Frontend engineer", "Open to work"] as const;

const Intro = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % INTRO_STATUS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="intro"
      className="relative flex h-screen w-full flex-col justify-end overflow-hidden bg-blue-300 px-6 pb-12 sm:px-10 sm:pb-16"
    >
      {/* Dotted white grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.95) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Soft depth glows so the white text pops on blue-300 */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-[45vw] w-[45vw] rounded-full bg-blue-500/25 blur-[100px]" />
      <div className="pointer-events-none absolute top-0 right-0 h-[35vw] w-[35vw] rounded-full bg-white/30 blur-[90px]" />

      <div className="relative z-10 flex flex-col gap-5">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[10ch] text-[clamp(3.75rem,11vw,12rem)] font-bold leading-[0.88] tracking-tighter text-white [text-shadow:0_6px_28px_rgba(29,78,216,0.55),0_10px_24px_rgba(0,0,0,0.3)]"
        >
          Surya Yedlapally
        </motion.h1>

        {/* Status wink slot with fixed height so nothing jumps */}
        <div className="flex h-12 items-center overflow-hidden sm:h-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={INTRO_STATUS[index]}
              initial={{ opacity: 0, scaleY: 0.1, y: 6 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.1, y: -6 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="flex origin-center items-center gap-3"
            >
              {index === 1 && (
                <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 ">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-800 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 sm:h-3 sm:w-3" />
                </span>
              )}
              <p className="text-[clamp(1.25rem,2.8vw,2.75rem)] font-semibold tracking-tight text-blue-950/90">
                {INTRO_STATUS[index]}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Intro;