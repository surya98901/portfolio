import { motion, type Variants } from "motion/react";

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const Education = () => {
  return (
    <div className="flex flex-col gap-8 pt-50">
      <p className="max-w-xl text-sm leading-relaxed text-blue-950/85 sm:text-base">
        Academic foundation in Computer Science &amp; Engineering alongside
        enterprise recognition for engineering leadership and release quality.
      </p>

      <motion.div
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="flex flex-col gap-5"
      >
        <motion.article
          variants={itemVariants}
          className="rounded-2xl border border-white/55 bg-white/45 p-6 shadow-[0_8px_24px_rgba(29,78,216,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white/70"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700">
                Education
              </span>
              <h3 className="mt-1 text-lg font-bold tracking-tight text-blue-950 sm:text-xl">
                B.Tech in Computer Science &amp; Engineering
              </h3>
              <p className="text-sm font-semibold text-blue-700">
                Lingaya&apos;s Vidyapeeth
              </p>
            </div>
            <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold text-white">
              CGPA: 8.2
            </span>
          </div>
        </motion.article>

        <motion.article
          variants={itemVariants}
          className="rounded-2xl border border-white/55 bg-white/45 p-6 shadow-[0_8px_24px_rgba(29,78,216,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white/70"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700">
                Award
              </span>
              <h3 className="mt-1 text-lg font-bold tracking-tight text-blue-950 sm:text-xl">
                WoW Award — Capgemini
              </h3>
            </div>
            <span className="rounded-full border border-white/70 bg-white/60 px-3 py-1 text-xs font-semibold text-blue-950">
              2023
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-blue-950/85">
            Recognized for leading the 3-week RCA turnaround, resolving a
            production-critical issue with QA, and improving release quality.
          </p>
        </motion.article>
      </motion.div>
    </div>
  );
};

export default Education;
