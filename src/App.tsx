import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Intro from "./components/Intro";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Connectblock from "./components/Connectblock";
import CustomCursor from "./components/CustomCursor";

const CONTENT_SECTIONS = [
  { id: "skills", label: "Skills", Component: Skills },
  { id: "experience", label: "Experience", Component: Experience },
  { id: "projects", label: "Projects", Component: Projects },
  { id: "education", label: "Education", Component: Education },
  { id: "links", label: "Links", Component: Connectblock },
] as const;

interface SectionHeaderProps {
  id: string;
  index: number;
  label: string;
  sectionTopPx: number;
  viewportHeight: number;
  maxScrollY: number;
}

function SectionHeader({
  id,
  index,
  label,
  sectionTopPx,
  viewportHeight,
  maxScrollY,
}: SectionHeaderProps) {
  const { scrollY } = useScroll();

  const start = Math.max(0, sectionTopPx - viewportHeight * 0.65);
  const desiredEnd = sectionTopPx + viewportHeight * 0.25;
  const end = Math.max(start + 1, Math.min(desiredEnd, maxScrollY));
  const fadeInStart = Math.max(0, start - 120);

  const rowOffsetPx = 32 + index * 44;
  const top = useTransform(scrollY, [start, end], [viewportHeight, rowOffsetPx]);
  const y = useTransform(scrollY, [start, end], ["-100%", "0%"]);
  const scale = useTransform(scrollY, [start, end], [1, 0.22]);
  const opacity = useTransform(
    scrollY,
    fadeInStart < start ? [fadeInStart, start] : [start, start + 1],
    fadeInStart < start ? [0, 1] : [1, 1]
  );

  const handleClick = () => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      style={{ top, y, scale, opacity, transformOrigin: "top left" }}
      className="fixed left-6 z-40 hidden cursor-pointer whitespace-nowrap bg-transparent p-0 text-left font-bold leading-none tracking-tighter text-white transition-colors hover:text-blue-50 lg:block text-[clamp(4rem,13vw,11rem)]"
      aria-label={`Jump to ${label}`}
    >
      {label}
      <span className="text-blue-700">.</span>
    </motion.button>
  );
}

function App() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [tops, setTops] = useState<number[]>(
    CONTENT_SECTIONS.map((_, i) => (i + 1) * 900)
  );
  const [vh, setVh] = useState<number>(() =>
    typeof window === "undefined" ? 900 : window.innerHeight
  );
  const [maxScrollY, setMaxScrollY] = useState<number>(() =>
    typeof window === "undefined" ? 4500 : CONTENT_SECTIONS.length * 900
  );

  useEffect(() => {
    const measure = () => {
      const nextVh = window.innerHeight;
      setVh(nextVh);
      setTops(
        CONTENT_SECTIONS.map(
          (_, i) => sectionRefs.current[i]?.offsetTop ?? (i + 1) * nextVh
        )
      );
      setMaxScrollY(
        Math.max(0, document.documentElement.scrollHeight - nextVh)
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    sectionRefs.current.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <main className="relative w-full overflow-x-clip bg-blue-300 font-mono">
      {/* Shared dotted grid & depth glows across all sections */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.95) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none fixed -bottom-24 -left-24 z-0 h-[45vw] w-[45vw] rounded-full bg-blue-500/20 blur-[110px]" />
      <div className="pointer-events-none fixed top-0 right-0 z-0 h-[35vw] w-[35vw] rounded-full bg-white/25 blur-[100px]" />

      <CustomCursor />

      <Intro />

      {CONTENT_SECTIONS.map((sec, index) => (
        <SectionHeader
          key={sec.id}
          id={sec.id}
          index={index}
          label={sec.label}
          sectionTopPx={tops[index] ?? 0}
          viewportHeight={vh}
          maxScrollY={maxScrollY}
        />
      ))}

      {CONTENT_SECTIONS.map(({ id, label, Component }, index) => (
        <section
          key={id}
          id={id}
          ref={(el) => {
            sectionRefs.current[index] = el;
          }}
          className="relative z-10 min-h-screen w-full border-t border-white/30 px-6 py-20 sm:px-10 lg:py-28 lg:pl-64 xl:pl-72"
        >
          <div className="mx-auto max-w-5xl">
            {/* Mobile / tablet inline heading (desktop uses the scroll-docking SectionHeader) */}
            <h2 className="mb-8 text-5xl font-bold leading-none tracking-tighter text-white sm:text-6xl lg:hidden">
              {label}
              <span className="text-blue-700">.</span>
            </h2>

            <Component />
          </div>
        </section>
      ))}
    </main>
  );
}

export default App;
