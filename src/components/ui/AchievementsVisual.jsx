import { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiGitCommit } from 'react-icons/fi';

export default function AchievementsVisual({
  achievements,
  activeId,
  onSelect,
}) {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(160);
  const spotY = useMotionValue(120);

  const springConfig = { damping: 24, stiffness: 180, mass: 0.5 };
  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [6, -6]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-6, 6]),
    springConfig
  );
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, rgba(56, 189, 248, 0.08), transparent 70%)`;

  const activeIndex = Math.max(
    0,
    achievements.findIndex((item) => item.id === activeId)
  );
  const active = achievements[activeIndex] ?? achievements[0];
  const progressPercent =
    achievements.length > 1
      ? (activeIndex / (achievements.length - 1)) * 100
      : 0;

  const handleMouseMove = (event) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;
    mouseX.set(relX / rect.width);
    mouseY.set(relY / rect.height);
    spotX.set(relX);
    spotY.set(relY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="mt-7 w-full max-w-md lg:max-w-none"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative rounded-2xl border border-white/10 bg-[#0c0c0f] shadow-2xl overflow-hidden"
      >
        {/* Subtle developer grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Cursor spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />

        {/* Window bar */}
        <div className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#111114]/90">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[11px] text-text-muted truncate pl-1">
              ~/milestones.log
            </span>
          </div>

          <div className="flex items-center gap-1 font-mono text-[10px] text-sky-400/80 shrink-0">
            <FiGitCommit className="text-xs" aria-hidden="true" />
            <span>main</span>
          </div>
        </div>

        {/* Interactive branch node graph */}
        <div className="relative z-10 px-4 pt-5 pb-4 border-b border-white/5">
          <div className="relative flex items-center justify-between">
            {/* Track background */}
            <div
              aria-hidden="true"
              className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[1px] bg-white/10"
            />
            {/* Active progress track */}
            <div
              aria-hidden="true"
              className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[1px] overflow-hidden"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-white/40 to-sky-400/80"
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {achievements.map((item) => {
              const isActive = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  onFocus={() => onSelect(item.id)}
                  aria-label={`Inspect milestone ${item.number}: ${item.title}`}
                  aria-pressed={isActive}
                  className={`relative z-10 w-8 h-8 rounded-full font-mono text-[11px] flex items-center justify-center border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0f] ${
                    isActive
                      ? 'border-sky-400/70 bg-[#101923] text-white shadow-[0_0_14px_rgba(56,189,248,0.28)]'
                      : 'border-white/15 bg-[#09090B] text-text-muted hover:border-white/40 hover:text-text-secondary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="achievement-node-halo"
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-full border border-sky-400/30 pointer-events-none"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <span>{item.number}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Developer code / commit inspection block */}
        <div className="relative z-10 px-4 py-4 font-mono text-[11px] leading-relaxed min-h-[126px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1.5"
            >
              <div className="flex gap-3">
                <span className="text-white/20 select-none w-3 text-right">1</span>
                <p className="truncate">
                  <span className="text-text-muted">commit </span>
                  <span className="text-sky-400/90">{active.dateTime}</span>
                  <span className="text-text-muted"> · #{active.number}</span>
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-white/20 select-none w-3 text-right">2</span>
                <p className="text-text-primary line-clamp-2">
                  <span className="text-text-muted">award: </span>
                  <span>&quot;{active.title}&quot;</span>
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-white/20 select-none w-3 text-right">3</span>
                <p className="text-zinc-300 truncate">
                  <span className="text-text-muted">org:   </span>
                  <span>&quot;{active.organization}&quot;</span>
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-white/20 select-none w-3 text-right">4</span>
                <p className="text-zinc-400 truncate">
                  <span className="text-text-muted">date:  </span>
                  <span>&quot;{active.date}&quot;</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Terminal status footer */}
        <div className="relative z-10 px-4 py-2.5 border-t border-white/5 bg-white/[0.015] flex items-center justify-between gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5 text-text-secondary truncate">
            <span className="text-emerald-400/90" aria-hidden="true">
              ✓
            </span>
            <span>milestone_{active.number} verified</span>
            <span
              aria-hidden="true"
              className="inline-block w-1.5 h-3 bg-white/50 animate-pulse"
            />
          </div>

          <span
            className={
              active.certificate ? 'text-sky-400/80 shrink-0' : 'text-text-muted shrink-0'
            }
          >
            {active.certificate ? 'cert: attached' : 'status: logged'}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
