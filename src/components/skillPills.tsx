import { motion, type Variants } from "motion/react";
import {
  type BackendSkill,
  type CloudToolsSkill,
  type FrontendSkill,
} from "../constants";

type AnySkill = FrontendSkill | BackendSkill | CloudToolsSkill;

const itemVariants:Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};
const SkillPill = ({ skill }: { skill: AnySkill }) => {
  const isDarkIcon = skill.id === "express" || skill.id === "shadcn-ui";

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      style={{ "--skill-accent": skill.accentColor } as React.CSSProperties}
      className="group relative flex items-center gap-3 rounded-2xl border border-white/55 bg-white/45 px-4 py-3 shadow-[0_8px_24px_rgba(29,78,216,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white/80"
    >

      <div
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 shadow-inner transition-transform duration-200 group-hover:scale-110"
        style={{
          boxShadow: `0 0 0 1px rgba(255,255,255,0.8), 0 4px 14px ${skill.accentColor}33`,
        }}
      >
        <img
          src={skill.logo}
          alt={skill.shortName ?? skill.name}
          className={`h-5 w-5 object-contain ${isDarkIcon ? "rounded-sm" : ""}`}
        />
      </div>

      <div className="flex flex-col leading-tight">
        <h3 className="text-sm font-semibold tracking-tight text-blue-950 sm:text-base">
          {skill.name}
        </h3>
        <span className="text-[11px] font-medium text-blue-900/65">
          {skill.category}
        </span>
      </div>
    </motion.div>
  );
};
export default SkillPill