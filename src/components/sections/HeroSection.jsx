import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import Typewriter from '../ui/Typewriter';
import FloatingElements from '../ui/FloatingElements';
import { fadeInUp } from '../../animations/variants';

export default function HeroSection({ onNext }) {
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButton, setShowButton] = useState(false);

  return (
    <PageWrapper className="overflow-hidden">
      <FloatingElements density="normal" />

      {/* Ambient gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-soft-pink/40 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 bg-lavender/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-sky/30 rounded-full blur-3xl" />
      </div>

      <div className="text-center space-y-6 sm:space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-4xl sm:text-5xl mb-4">🎂</span>
        </motion.div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gradient leading-tight px-2">
          <Typewriter
            text="Happy Birthday Didi ❤️"
            speed={90}
            onComplete={() => setShowSubtitle(true)}
          />
        </h1>

        {showSubtitle && (
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-xl text-[#8b7a9a] font-medium max-w-md mx-auto"
            onAnimationComplete={() => setTimeout(() => setShowButton(true), 400)}
          >
            Ek chhota sa surprise sirf tumhare liye...
          </motion.p>
        )}

        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pt-4"
          >
            <Button onClick={onNext} className="text-base sm:text-lg px-10">
              Open Surprise 🎁
            </Button>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
