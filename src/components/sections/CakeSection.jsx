import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import { fireCakeCut, fireCelebration } from '../../utils/confetti';
import { fadeInUp } from '../../animations/variants';

function Cake({ isCut }) {
  return (
    <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto" aria-hidden="true">
      {/* Plate */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 sm:w-52 h-4 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full shadow-md" />

      {/* Cake base */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-36 sm:w-44 h-20 sm:h-24 rounded-b-2xl"
        style={{
          background: 'linear-gradient(180deg, #ffb6c1 0%, #f8a4c4 50%, #e879a9 100%)',
        }}
        animate={isCut ? { x: [-2, 2, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Frosting drip */}
        <div className="absolute -top-2 left-0 right-0 h-6 bg-white/90 rounded-t-xl">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute bottom-0 w-4 h-5 bg-white/90 rounded-b-full"
              style={{ left: `${8 + i * 14}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Top layer */}
      <motion.div
        className="absolute bottom-[5.5rem] sm:bottom-[6.5rem] left-1/2 -translate-x-1/2 w-28 sm:w-32 h-12 sm:h-14 rounded-xl"
        style={{
          background: 'linear-gradient(180deg, #ffe5d4 0%, #ffb899 100%)',
        }}
      />

      {/* Candles */}
      <div className="absolute bottom-[7.5rem] sm:bottom-[8.5rem] left-1/2 -translate-x-1/2 flex gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col items-center">
            <AnimatePresence>
              {!isCut && (
                <motion.div
                  initial={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="relative"
                >
                  <motion.div
                    className="w-2 h-3 rounded-full bg-gradient-to-t from-orange-400 to-yellow-300"
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.9, 1, 0.9],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-200 rounded-full blur-[2px]" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="w-1.5 h-6 bg-gradient-to-b from-pink-300 to-pink-400 rounded-sm mt-0.5" />
          </div>
        ))}
      </div>

      {/* Cut line animation */}
      <AnimatePresence>
        {isCut && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 w-40 h-0.5 bg-white/60 origin-center"
          />
        )}
      </AnimatePresence>

      {/* Slice separation */}
      <AnimatePresence>
        {isCut && (
          <motion.div
            initial={{ x: 0, rotate: 0 }}
            animate={{ x: 30, rotate: 8 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-4 left-1/2 w-16 h-20 rounded-b-xl"
            style={{
              background: 'linear-gradient(180deg, #ffb6c1 0%, #f8a4c4 100%)',
              marginLeft: '-2rem',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CakeSection({ onNext }) {
  const [isCut, setIsCut] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const handleCut = () => {
    if (isCut) return;
    setIsCut(true);
    setCelebrating(true);
    fireCakeCut();
    setTimeout(() => fireCelebration(), 500);
  };

  return (
    <PageWrapper>
      <div className="space-y-8 text-center">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <span className="text-3xl">🎂</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gradient mt-3">
            Cake Cutting Time!
          </h2>
          <p className="text-sm sm:text-base text-[#8b7a9a] mt-2">
            Virtual cake hai, calories nahi 😄
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 sm:p-12 soft-shadow"
        >
          <Cake isCut={isCut} />

          {!isCut ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <Button onClick={handleCut} className="text-base sm:text-lg">
                Cut the Cake 🎂
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-8 space-y-4"
            >
              <p className="text-lg sm:text-xl font-bold text-gradient">
                Happy Birthday Didi! 🎉
              </p>
              <p className="text-sm text-[#8b7a9a]">
                🎵 *Happy Birthday song playing in background*
              </p>
              <Button onClick={onNext}>Grand Finale 🎆</Button>
            </motion.div>
          )}
        </motion.div>

        {celebrating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl"
            aria-hidden="true"
          >
            🎊 ✨ 🎈
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
