import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import { letterContent } from '../../data/content';
import { fadeInUp, staggerContainer } from '../../animations/variants';

export default function LetterSection({ onNext }) {
  return (
    <PageWrapper>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp} className="text-center mb-8">
          <span className="text-3xl">💌</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gradient mt-3">
            Ek Letter Tumhare Naam
          </h2>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="paper-texture rounded-2xl sm:rounded-3xl p-6 sm:p-10 soft-shadow relative max-w-2xl mx-auto"
        >
          {/* Paper fold effect */}
          <div className="absolute top-0 right-8 w-12 h-12 bg-gradient-to-br from-[#f5f0e8] to-[#e8e0d4] transform rotate-45 -translate-y-6 opacity-60 rounded-sm hidden sm:block" />

          <p className="handwriting text-2xl sm:text-3xl text-soft-pink-deep font-semibold mb-6">
            {letterContent.greeting}
          </p>

          <div className="space-y-4">
            {letterContent.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="handwriting text-lg sm:text-xl md:text-2xl text-[#5a4d68] leading-relaxed"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="handwriting text-xl sm:text-2xl text-lavender-deep font-bold mt-8 text-right"
          >
            {letterContent.signature}
          </motion.p>

          {/* Small illustrations */}
          <div className="flex justify-between mt-6 opacity-60 text-2xl" aria-hidden="true">
            <span>🌸</span>
            <span>✨</span>
            <span>💖</span>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="text-center pt-4">
          <Button onClick={onNext}>Aage Badho →</Button>
        </motion.div>
      </motion.div>
    </PageWrapper>
  );
}
