import { motion, AnimatePresence } from 'framer-motion';

export default function CutePopup({ popup }) {
  return (
    <AnimatePresence>
      {popup && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
          role="status"
          aria-live="polite"
        >
          <div className="glass-strong rounded-2xl px-5 py-3 soft-shadow flex items-center gap-2 whitespace-nowrap">
            <span className="text-xl">{popup.emoji}</span>
            <span className="text-sm sm:text-base font-semibold text-[#6b5b7a]">
              {popup.text}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
