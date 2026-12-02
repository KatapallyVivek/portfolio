import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { achievements } from '../../data/achievements';
import Container from '../layout/Container';
import AchievementsVisual from './AchievementsVisual';
import CertificateModal from './CertificateModal';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

function AchievementRow({
  achievement,
  index,
  isHighlighted,
  onActivate,
  onViewCertificate,
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      onMouseEnter={() => onActivate(achievement.id)}
      onFocus={() => onActivate(achievement.id)}
      className={`group relative border-t border-white/10 py-6 md:py-7 pl-4 sm:pl-5 transition-colors duration-300 ${
        isHighlighted ? 'bg-white/[0.02]' : 'hover:bg-white/[0.015]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0 top-6 bottom-6 w-[2px] bg-white/70 origin-center transition-transform duration-300 ease-out ${
          isHighlighted ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
        }`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-y-2.5 sm:gap-x-6 items-baseline">
        <div className="sm:col-span-3 flex items-baseline gap-3 sm:block">
          <span
            className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
              isHighlighted
                ? 'text-text-primary'
                : 'text-text-muted group-hover:text-text-primary'
            }`}
          >
            {achievement.number}
          </span>
          <span aria-hidden="true" className="text-white/20 sm:hidden">
            /
          </span>
          <time
            dateTime={achievement.dateTime}
            className="block font-mono text-xs text-text-secondary sm:mt-1.5"
          >
            {achievement.date}
          </time>
        </div>

        <div className="sm:col-span-9">
          <h3 className="text-lg md:text-xl font-semibold tracking-tight text-text-primary group-hover:text-white leading-snug transition-colors duration-300">
            {achievement.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-text-muted tracking-wide">
            {achievement.organization}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary max-w-2xl">
            {achievement.description}
          </p>

          {achievement.certificate && (
            <div className="mt-5">
              <motion.button
                type="button"
                onClick={() => onViewCertificate(achievement)}
                aria-label={`View certificate for ${achievement.title}`}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97, y: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="group/btn relative inline-flex p-[1px] rounded-lg overflow-hidden bg-white/15 shadow-[0_0_12px_rgba(56,189,248,0.06)] hover:shadow-[0_0_18px_rgba(56,189,248,0.2)] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220%] aspect-square animate-[spin_3.6s_linear_infinite] opacity-75 group-hover/btn:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(56, 189, 248, 0.35) 315deg, rgba(165, 243, 252, 0.95) 345deg, rgba(255, 255, 255, 0.95) 355deg, transparent 360deg)',
                  }}
                />

                <span className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[7px] bg-[#0c0c0f] overflow-hidden font-mono text-xs tracking-wide text-text-primary">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#FAFAFA] translate-y-full group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-[#09090B] group-focus-visible/btn:text-[#09090B]">
                    View Certificate
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 w-3.5 h-3.5 overflow-hidden flex items-center justify-center text-text-secondary transition-colors duration-300 group-hover/btn:text-[#09090B] group-focus-visible/btn:text-[#09090B]"
                  >
                    <FiArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-full group-hover/btn:-translate-y-full group-focus-visible/btn:translate-x-full group-focus-visible/btn:-translate-y-full" />
                    <FiArrowUpRight className="absolute inset-0 w-3.5 h-3.5 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 group-focus-visible/btn:translate-x-0 group-focus-visible/btn:translate-y-0" />
                  </span>
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export default function AchievementsSection() {
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const [activeId, setActiveId] = useState(achievements[0]?.id ?? null);
  const handleCloseModal = useCallback(() => setSelectedAchievement(null), []);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-16 md:py-24 border-t border-white/5"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-3">
                Recognition
              </p>
              <h2
                id="achievements-heading"
                className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary"
              >
                Achievements
              </h2>
              <p className="mt-3 text-sm md:text-base text-text-secondary leading-relaxed max-w-xs">
                Highlights from my engineering journey.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              <AchievementsVisual
                achievements={achievements}
                activeId={activeId}
                onSelect={setActiveId}
              />
            </motion.div>
          </div>

          <div className="lg:col-span-8">
            <ol aria-label="Achievements list" className="border-b border-white/10">
              {achievements.map((achievement, index) => (
                <AchievementRow
                  key={achievement.id}
                  achievement={achievement}
                  index={index}
                  isHighlighted={achievement.id === activeId}
                  onActivate={setActiveId}
                  onViewCertificate={setSelectedAchievement}
                />
              ))}
            </ol>
          </div>
        </div>
      </Container>

      <CertificateModal
        achievement={selectedAchievement}
        onClose={handleCloseModal}
      />
    </section>
  );
}
