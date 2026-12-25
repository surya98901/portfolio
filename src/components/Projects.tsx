import { motion, type Variants } from "motion/react";
import { PROJECTS } from "../constants";



const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const Projects = () => {
  return (
    <div className="flex flex-col gap-8 pt-50">
      <p className="max-w-xl text-sm leading-relaxed text-blue-950/85 sm:text-base">
        Full-stack and AI-powered web applications built with React, TypeScript,
        Node.js, MongoDB, Firebase, and modern LLM APIs.
      </p>

      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="group flex flex-col justify-between rounded-2xl border border-white/55 bg-white/45 p-6 shadow-[0_8px_24px_rgba(29,78,216,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white/75"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold tracking-widest text-blue-700">
                  0{idx + 1}
                </span>
                <span className="rounded-full border border-white/70 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-blue-950">
                  {project.tag}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold tracking-tight text-blue-950">
                {project.title}
              </h3>
              <p className="text-xs font-semibold text-blue-700">
                {project.subtitle}
              </p>

              <ul className="mt-3 flex flex-col gap-2">
                {project.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs leading-relaxed text-blue-950/80 sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/70 bg-white/65 px-2.5 py-1 text-[11px] font-semibold text-blue-950"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/50 pt-3 text-xs font-bold">
                {project.links.map((link) =>
                  link.href ? (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-blue-700 transition-colors hover:text-blue-950"
                    >
                      {link.label} -&gt;
                    </a>
                  ) : (
                    <span
                      key={link.label}
                      className="text-blue-950/65"
                    >
                      {link.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
