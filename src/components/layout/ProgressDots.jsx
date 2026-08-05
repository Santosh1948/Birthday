import { motion } from 'framer-motion';

export default function ProgressDots({ current, total, onDotClick }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex gap-2 px-4 py-2 glass rounded-full soft-shadow">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onDotClick?.(i)}
          className="p-1 min-w-[28px] min-h-[28px] flex items-center justify-center"
          aria-label={`Go to section ${i + 1}`}
        >
          <motion.span
            className={`block rounded-full transition-colors duration-300 ${
              i === current
                ? 'w-3 h-3 bg-gradient-to-r from-soft-pink-deep to-lavender-deep'
                : 'w-2 h-2 bg-[#d4c4de] hover:bg-lavender-deep/60'
            }`}
            animate={i === current ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </button>
      ))}
    </div>
  );
}
