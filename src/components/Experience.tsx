import { motion, type Variants } from "motion/react";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "capgemini-a2",
    role: "Software Engineer (Associate-2)",
    company: "Capgemini Engineering",
    period: "Aug 2023 — Mar 2024",
    summary:
      "Promoted for strong ownership and contributions to UI reliability in a large-scale React application.",
    highlights: [
      "Team Leadership & RCA Turnaround: Led a team of 6 in parallel with core engineering duties to clear a 3-month backlog of pending Root Cause Analyses (RCAs) within a compressed 3-week timeline, partnering with QA to isolate a production-critical bug and strengthen the test suite (earning the WoW Award).",
      "Designed reusable React components, Redux architecture, and Tailwind-based UI systems.",
      "Built shared component libraries and custom hooks, improving developer productivity and consistency.",
      "Developed unit and integration tests using Jest, reducing production defects.",
    ],
    stack: ["React", "TypeScript", "Redux", "Tailwind CSS", "Jest"],
  },
  {
    id: "capgemini-a1",
    role: "Software Engineer (Associate-1)",
    company: "Capgemini Engineering",
    period: "Jan 2022 — Aug 2023",
    summary:
      "Delivered responsive React interfaces and automated component test suites across Agile product teams.",
    highlights: [
      "Developed responsive React interfaces directly from Figma designs.",
      "Implemented Redux state management and reusable UI patterns across feature modules.",
      "Created automated unit and component tests using Jest and React Testing Library.",
      "Collaborated in Agile teams to deliver production-ready features on schedule.",
    ],
    stack: [
      "React",
      "JavaScript (ES6+)",
      "Redux",
      "Jest",
      "React Testing Library",
    ],
  },
];

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const Experience = () => {
  return (
    <div className="flex flex-col gap-8 pt-50">


      <motion.div
        variants={listVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative flex flex-col gap-6 border-l-2 border-white/60 pl-6"
      >
        {EXPERIENCES.map((item) => (
          <motion.article
            key={item.id}
            variants={cardVariants}
            className="relative rounded-2xl border border-white/55 bg-white/45 p-6 shadow-[0_8px_24px_rgba(29,78,216,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white/70"
          >
            {/* Timeline dot */}
            <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-white bg-blue-700 shadow-sm" />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-blue-950 sm:text-xl">
                  {item.role}
                </h3>
                <p className="text-sm font-semibold text-blue-700">
                  {item.company}
                </p>
              </div>
              <span className="rounded-full border border-white/70 bg-white/60 px-3 py-1 text-xs font-semibold text-blue-950">
                {item.period}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-blue-950/85">
              {item.summary}
            </p>

            <ul className="mt-4 flex flex-col gap-2">
              {item.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-blue-950/80 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/70 bg-white/65 px-2.5 py-1 text-[11px] font-semibold text-blue-950"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
};

export default Experience;
