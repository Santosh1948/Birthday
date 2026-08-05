import { useEffect } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import FloatingElements from '../ui/FloatingElements';
import Footer from '../layout/Footer';
import { fireFireworks, fireConfetti } from '../../utils/confetti';
import { fadeInUp, gentlePulse } from '../../animations/variants';

export default function FinalSection() {
  useEffect(() => {
    fireFireworks();
    const timer = setTimeout(() => fireConfetti({ particleCount: 100 }), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <PageWrapper className="overflow-hidden">
      <FloatingElements density="normal" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-soft-pink-deep rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="text-center space-y-6 sm:space-y-8 py-8">
        <motion.div
          animate={gentlePulse}
          className="inline-block"
        >
          <span className="text-5xl sm:text-6xl">🎆</span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-3xl sm:text-5xl md:text-6xl font-bold text-gradient leading-tight px-2"
        >
          Happy Birthday Didi ❤️
        </motion.h1>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="space-y-2 sm:space-y-3"
        >
          <p className="text-base sm:text-xl text-[#6b5b7a] font-medium">
            Stay Happy.
          </p>
          <p className="text-base sm:text-xl text-[#6b5b7a] font-medium">
            Stay Healthy.
          </p>
          <p className="text-base sm:text-xl text-[#6b5b7a] font-medium">
            Always Keep Smiling.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg sm:text-2xl font-bold text-soft-pink-deep"
        >
          Love You So Much ❤️
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="handwriting text-xl sm:text-3xl text-lavender-deep font-semibold"
        >
          — Tumhara Chhota Bhai
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center gap-3 text-2xl sm:text-3xl pt-4"
          aria-hidden="true"
        >
          {['❤️', '💖', '🎂', '✨', '🎈'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <Footer />
    </PageWrapper>
  );
}
