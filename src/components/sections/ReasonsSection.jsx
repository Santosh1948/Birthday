import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import { reasons } from '../../data/content';
import { fadeInUp, staggerContainer } from '../../animations/variants';

export default function ReasonsSection({ onNext }) {
  return (
    <PageWrapper>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        <motion.div variants={fadeInUp} className="text-center">
          <span className="text-3xl">👑</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gradient mt-3">
            Reasons Why You&apos;re The Best Sister
          </h2>
          <p className="text-sm sm:text-base text-[#8b7a9a] mt-2">
            Bas kuch reasons... list bahut lambi hai actually
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{
                y: -6,
                boxShadow: '0 12px 40px rgba(232, 121, 169, 0.2)',
              }}
              transition={{ duration: 0.35 }}
              className="glass rounded-2xl p-5 sm:p-6 soft-shadow flex gap-4 items-start"
            >
              <motion.span
                className="text-3xl sm:text-4xl shrink-0"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              >
                {reason.emoji}
              </motion.span>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#5a4d68] mb-1">
                  {reason.title}
                </h3>
                <p className="text-sm sm:text-base text-[#8b7a9a] leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeInUp} className="text-center pt-4">
          <Button onClick={onNext}>Quiz Time 🎯</Button>
        </motion.div>
      </motion.div>
    </PageWrapper>
  );
}
