import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';

function CertificateImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div className="px-6 py-12 text-center max-w-md">
        <p className="font-mono text-xs text-text-secondary">
          Certificate image not found at{' '}
          <span className="text-text-primary">{src}</span>
        </p>
        <p className="mt-2 text-xs text-text-muted">
          Add the image file inside <code className="text-text-secondary">public{src}</code> to display it here.
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`max-h-[68vh] w-auto max-w-full object-contain rounded border border-white/10 transition-all duration-300 ease-out ${
        isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.985]'
      }`}
    />
  );
}

export default function CertificateModal({ achievement, onClose }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!achievement) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [achievement, onClose]);

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          key="certificate-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            key={achievement.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#111113] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-text-muted uppercase tracking-wider">
                  {achievement.number} · {achievement.date}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="mt-0.5 text-sm sm:text-base font-semibold text-text-primary"
                >
                  {achievement.title}
                </h3>
                <p className="font-mono text-xs text-text-muted mt-0.5">
                  {achievement.organization}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg border border-white/10 text-text-secondary hover:text-white hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60 cursor-pointer"
              >
                <FiX className="text-base" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#09090B] flex items-center justify-center min-h-[260px] max-h-[75vh] overflow-auto">
              <CertificateImage
                key={achievement.certificate}
                src={achievement.certificate}
                alt={`${achievement.title} certificate`}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
