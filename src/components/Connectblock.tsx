import { motion, type Variants } from "motion/react";

interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  note: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com",
    href: "https://github.com/surya98901",
    note: "Source code & full-stack experiments.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com",
    href: "https://www.linkedin.com/in/surya-yedlapally-163451171/",
    note: "Professional experience & background.",
  },
  {
    id: "email",
    label: "Email",
    handle: "shreepada999@gmail.com",
    href: "mailto:shreepada999@gmail.com",
    note: "Direct line for frontend engineering roles & collaborations.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const Connectblock = () => {
  return (
    <div className="flex flex-col justify-between gap-12 pt-30">
      <div className="flex flex-col gap-6">
        <p className="max-w-xl text-sm leading-relaxed text-blue-950/85 sm:text-base">
          Open to frontend engineering roles and building scalable React &amp;
          AI-powered web products. Feel free to reach out directly.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {SOCIAL_LINKS.map((link) => (
            <motion.a
              key={link.id}
              variants={itemVariants}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noreferrer noopener" : undefined
              }
              className="group flex flex-col justify-between rounded-2xl border border-white/55 bg-white/45 p-5 shadow-[0_8px_24px_rgba(29,78,216,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white/75"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-bold tracking-tight text-blue-950 sm:text-lg">
                  {link.label}
                </h3>
                <span className="text-sm font-bold text-blue-700 transition-transform duration-200 group-hover:translate-x-1">
                  -&gt;
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-blue-700">
                {link.handle}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-blue-950/75">
                {link.note}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/45 pt-6 text-xs font-medium text-blue-950/70">
        <span>Surya Yedlapally · Frontend Engineer</span>
        <a
          href="#intro"
          className="rounded-lg border border-white/60 bg-white/45 px-3 py-1.5 font-semibold text-blue-950 transition-colors hover:bg-white/80"
        >
          Back to top ↑
        </a>
      </div>
    </div>
  );
};

export default Connectblock;
