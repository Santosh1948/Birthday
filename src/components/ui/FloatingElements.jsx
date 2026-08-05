import { motion } from 'framer-motion';

const floatingItems = [
  { emoji: '❤️', top: '8%', left: '5%', delay: 0, duration: 5 },
  { emoji: '💕', top: '15%', right: '8%', delay: 1, duration: 6 },
  { emoji: '🎈', top: '25%', left: '12%', delay: 0.5, duration: 7 },
  { emoji: '🎈', top: '10%', right: '15%', delay: 2, duration: 5.5 },
  { emoji: '🌸', top: '60%', left: '3%', delay: 1.5, duration: 6.5 },
  { emoji: '🌸', top: '70%', right: '5%', delay: 0.8, duration: 5 },
  { emoji: '✨', top: '40%', left: '8%', delay: 2.5, duration: 4 },
  { emoji: '✨', top: '50%', right: '10%', delay: 1.2, duration: 4.5 },
  { emoji: '💖', top: '80%', left: '15%', delay: 3, duration: 6 },
  { emoji: '🎀', top: '85%', right: '12%', delay: 0.3, duration: 5.5 },
];

export default function FloatingElements({ density = 'normal' }) {
  const items = density === 'light' ? floatingItems.slice(0, 5) : floatingItems;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {items.map((item, i) => (
        <motion.span
          key={i}
          className="absolute text-xl sm:text-2xl md:text-3xl select-none opacity-40 sm:opacity-50"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          animate={{
            y: [0, -15, 0],
            x: [0, 5, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  );
}
