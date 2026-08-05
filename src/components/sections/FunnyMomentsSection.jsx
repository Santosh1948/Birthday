import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import { funnyMoments } from '../../data/content';
import { fadeInUp } from '../../animations/variants';

export default function FunnyMomentsSection({ onNext }) {
  return (
    <PageWrapper>
      <div className="space-y-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <span className="text-3xl">😂</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gradient mt-3">
            Funny Moments
          </h2>
          <p className="text-sm sm:text-base text-[#8b7a9a] mt-2">
            Woh sab yaadein jinpe hum dono hasta rehte hain...
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {funnyMoments.map((moment, i) => (
            <GlassCard key={i} delay={i * 0.08} className="relative overflow-hidden group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-3xl sm:text-4xl block mb-3">{moment.emoji}</span>
                <p className="text-base sm:text-lg font-semibold text-[#5a4d68] mb-2">
                  {moment.text}
                </p>
                <motion.p
                  initial={{ opacity: 0.6 }}
                  whileHover={{ opacity: 1 }}
                  className="text-sm text-[#9b8aa8] italic"
                >
                  {moment.reaction}
                </motion.p>

                {/* Emoji reaction burst on hover */}
                <motion.span
                  className="absolute top-3 right-3 text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {moment.emoji}
                </motion.span>
              </motion.div>
            </GlassCard>
          ))}
        </div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center pt-4"
        >
          <Button onClick={onNext}>Reasons Dekho ❤️</Button>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
