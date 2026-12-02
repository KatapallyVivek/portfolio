import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  SiC,
  SiCss,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRender,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaJava } from 'react-icons/fa';
import { FiTerminal } from 'react-icons/fi';
import Container from '../layout/Container';
import { techGroups } from '../../data/tech';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const AUTO_STEP_MS = 550;

const FLATTENED_TECH = techGroups.flatMap((group) =>
  group.items.map((tech) => ({ groupId: group.id, tech }))
);
const TOTAL_TECH_COUNT = FLATTENED_TECH.length;

const TECH_ICONS = {
  c: SiC,
  python: SiPython,
  java: FaJava,
  javascript: SiJavascript,
  typescript: SiTypescript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mysql: SiMysql,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  docker: SiDocker,
  linux: SiLinux,
  actions: SiGithubactions,
  vercel: SiVercel,
  render: SiRender,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  postman: SiPostman,
};

function TechChip({ tech, index, isActive, onHoverStart, onHoverEnd }) {
  const Icon = TECH_ICONS[tech.id] ?? FiTerminal;

  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{
        duration: 0.35,
        delay: index * 0.035,
        ease: EASE_OUT_EXPO,
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative"
    >
      <motion.div
        animate={{ y: isActive ? -2 : 0 }}
        transition={{ type: 'spring', stiffness: 520, damping: 30 }}
        className="relative inline-flex items-center gap-2.5 px-3 py-2 rounded-lg border border-white/[0.08] bg-[#09090B]/85 transition-colors duration-200 select-none overflow-hidden"
      >
        {/* Sliding focus frame that glides left-to-right across chips */}
        {isActive && (
          <motion.span
            layoutId="tech-chip-focus"
            aria-hidden="true"
            transition={{
              type: 'spring',
              stiffness: 480,
              damping: 34,
              mass: 0.7,
            }}
            className="absolute inset-0 rounded-lg border pointer-events-none"
            style={{
              borderColor: `${tech.color}66`,
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
            }}
          />
        )}

        {/* Top hairline accent */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            opacity: isActive ? 0.95 : 0,
            scaleX: isActive ? 1 : 0.3,
          }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[1.5px] w-7 rounded-full pointer-events-none"
          style={{ backgroundColor: tech.color }}
        />

        <motion.span
          animate={{ scale: isActive ? 1.12 : 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 28 }}
          className="relative z-10 flex items-center justify-center"
        >
          <Icon
            aria-hidden="true"
            className="text-[16px] transition-colors duration-200"
            style={{ color: isActive ? tech.color : '#71717a' }}
          />
        </motion.span>

        <span
          className={`relative z-10 font-mono text-xs tracking-tight transition-colors duration-200 ${
            isActive ? 'text-text-primary' : 'text-text-secondary'
          }`}
        >
          {tech.name}
        </span>
      </motion.div>
    </motion.li>
  );
}

function TechModuleCard({
  group,
  index,
  spanClass,
  activeTech,
  onHoverTech,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isCardHovered, setIsCardHovered] = useState(false);

  const isModuleActive = Boolean(activeTech);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.055), transparent 70%)`;

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: EASE_OUT_EXPO,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => {
        setIsCardHovered(false);
        onHoverTech(null);
      }}
      className={`group/card relative rounded-2xl border bg-[#0c0c0f] p-5 sm:p-6 transition-colors duration-300 ${
        isModuleActive || isCardHovered
          ? 'border-white/20'
          : 'border-white/[0.08]'
      } ${spanClass}`}
    >
      {/* Subtle cursor-following radial surface light */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: spotlight,
          opacity: isCardHovered ? 1 : 0,
        }}
      />

      {/* Module header */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`font-mono text-[11px] tracking-widest transition-colors duration-300 ${
                isModuleActive ? 'text-text-secondary' : 'text-text-muted'
              }`}
            >
              {group.number}
            </span>
            <span aria-hidden="true" className="text-white/20 text-xs">
              /
            </span>
            <h3 className="text-base font-semibold tracking-tight text-text-primary">
              {group.category}
            </h3>
          </div>
          <p className="mt-1 font-mono text-[11px] text-text-muted">
            {group.summary}
          </p>
        </div>

        {/* Live telemetry indicator */}
        <div className="h-5 flex items-center shrink-0">
          <AnimatePresence mode="wait">
            {activeTech ? (
              <motion.span
                key={activeTech.id}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 4 }}
                transition={{ duration: 0.12, ease: EASE_OUT_EXPO }}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-primary"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: activeTech.color }}
                />
                <span>{activeTech.name}</span>
              </motion.span>
            ) : (
              <motion.span
                key="count"
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 4 }}
                transition={{ duration: 0.12, ease: EASE_OUT_EXPO }}
                className="font-mono text-[11px] text-white/25"
              >
                {String(group.items.length).padStart(2, '0')}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Hairline divider with automatic left-to-right sweep when module is active */}
      <div
        aria-hidden="true"
        className="relative z-10 my-4 h-[1px] bg-white/[0.07] overflow-hidden"
      >
        <motion.div
          key={isModuleActive ? 'sweep-active' : 'sweep-idle'}
          initial={{ x: '-100%', opacity: 0 }}
          animate={
            isModuleActive
              ? { x: '200%', opacity: [0, 0.9, 0] }
              : { x: '-100%', opacity: 0 }
          }
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />
      </div>

      {/* Technology chips */}
      <ul
        aria-label={`${group.category} technologies`}
        className="relative z-10 flex flex-wrap gap-2"
      >
        {group.items.map((tech, idx) => (
          <TechChip
            key={tech.id}
            tech={tech}
            index={idx}
            isActive={activeTech?.id === tech.id}
            onHoverStart={() => onHoverTech({ groupId: group.id, tech })}
            onHoverEnd={() => onHoverTech(null)}
          />
        ))}
      </ul>
    </motion.article>
  );
}

const BENTO_SPANS = [
  'md:col-span-1 lg:col-span-2',
  'md:col-span-1 lg:col-span-2',
  'md:col-span-1 lg:col-span-2',
  'md:col-span-1 lg:col-span-3',
  'md:col-span-2 lg:col-span-3',
];

export default function TechStack() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const [autoIndex, setAutoIndex] = useState(0);
  const [hoveredEntry, setHoveredEntry] = useState(null);

  useEffect(() => {
    if (!isInView || hoveredEntry || shouldReduceMotion) return undefined;

    const timer = setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % TOTAL_TECH_COUNT);
    }, AUTO_STEP_MS);

    return () => clearInterval(timer);
  }, [isInView, hoveredEntry, shouldReduceMotion]);

  const handleHoverTech = (entry) => {
    setHoveredEntry(entry);
    if (entry) {
      const matchedIndex = FLATTENED_TECH.findIndex(
        (item) =>
          item.groupId === entry.groupId && item.tech.id === entry.tech.id
      );
      if (matchedIndex !== -1) {
        setAutoIndex(matchedIndex);
      }
    }
  };

  const activeEntry =
    hoveredEntry ?? (shouldReduceMotion ? null : FLATTENED_TECH[autoIndex]);

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="py-16 md:py-24 border-t border-white/5 relative z-10"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-3">
              Architecture
            </p>
            <h2
              id="tech-stack-heading"
              className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary"
            >
              Tech Stack
            </h2>
          </div>

          <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-md md:text-right">
            A minimal, curated list of tools I use to build software.
          </p>
        </motion.div>

        <LayoutGroup id="tech-bento">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {techGroups.map((group, index) => (
              <TechModuleCard
                key={group.id}
                group={group}
                index={index}
                spanClass={BENTO_SPANS[index] ?? 'md:col-span-1 lg:col-span-2'}
                activeTech={
                  activeEntry?.groupId === group.id ? activeEntry.tech : null
                }
                onHoverTech={handleHoverTech}
              />
            ))}
          </div>
        </LayoutGroup>
      </Container>
    </section>
  );
}
