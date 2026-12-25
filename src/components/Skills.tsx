import { useState } from "react";
import { motion, type Variants } from "motion/react";
import {
  BACKEND_SKILLS,
  CLOUD_AND_TOOLS_SKILLS,
  FRONTEND_SKILLS,
} from "../constants";
import SkillPill from "./skillPills";

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

type FilterTab = "all" | "frontend" | "backend" | "cloud & tools";

const Skills = () => {
  const [filter, setFilter] = useState<FilterTab>("all");

  const showFrontend = filter === "all" || filter === "frontend";
  const showBackend = filter === "all" || filter === "backend";
  const showCloudTools = filter === "all" || filter === "cloud & tools";

  return (
    <div className="flex flex-col gap-10 py-10">
      <div className="flex flex-col justify-end gap-4 sm:flex-row sm:items-end">


        <div className="flex w-fit flex-wrap items-center gap-1 rounded-xl border border-white/60 bg-white/40 p-1 backdrop-blur-md">
          {(["all", "frontend", "backend", "cloud & tools"] as const).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors sm:text-sm ${filter === tab
                  ? "bg-blue-700 text-white shadow-sm"
                  : "text-blue-950/75 hover:bg-white/50 hover:text-blue-950"
                  }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
      </div>

      {showFrontend && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-700" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-blue-950/80">
              Frontend ({FRONTEND_SKILLS.length})
            </h3>
          </div>
          <motion.div
            key={`frontend-${filter}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
          >
            {FRONTEND_SKILLS.map((skill) => (
              <SkillPill key={skill.id} skill={skill} />
            ))}
          </motion.div>
        </div>
      )}

      {showBackend && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-700" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-blue-950/80">
              Backend &amp; DB ({BACKEND_SKILLS.length})
            </h3>
          </div>
          <motion.div
            key={`backend-${filter}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
          >
            {BACKEND_SKILLS.map((skill) => (
              <SkillPill key={skill.id} skill={skill} />
            ))}
          </motion.div>
        </div>
      )}

      {showCloudTools && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-700" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-blue-950/80">
              Cloud, Testing &amp; AI ({CLOUD_AND_TOOLS_SKILLS.length})
            </h3>
          </div>
          <motion.div
            key={`cloud-${filter}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
          >
            {CLOUD_AND_TOOLS_SKILLS.map((skill) => (
              <SkillPill key={skill.id} skill={skill} />
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Skills;
