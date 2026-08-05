import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import Button from '../ui/Button';
import { quizQuestions } from '../../data/content';
import { fadeInUp } from '../../animations/variants';

export default function QuizSection({ onNext }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[currentQ];

  const handleSelect = (option) => {
    if (selected) return;
    setSelected(option);
    setShowResult(true);

    setTimeout(() => {
      if (currentQ < quizQuestions.length - 1) {
        setCurrentQ((prev) => prev + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        setFinished(true);
      }
    }, 2000);
  };

  return (
    <PageWrapper>
      <div className="space-y-8 max-w-lg mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <span className="text-3xl">🎯</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gradient mt-3">
            Mini Quiz
          </h2>
          <p className="text-sm sm:text-base text-[#8b7a9a] mt-2">
            Thoda fun quiz... honest answers only 😏
          </p>
        </motion.div>

        {!finished ? (
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="glass rounded-3xl p-6 sm:p-8 soft-shadow"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs sm:text-sm text-[#9b8aa8] font-medium">
                Question {currentQ + 1}/{quizQuestions.length}
              </span>
              <div className="flex gap-1">
                {quizQuestions.map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i <= currentQ ? 'bg-soft-pink-deep' : 'bg-[#e0d4ea]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-[#5a4d68] mb-6 text-center">
              {question.question}
            </h3>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {question.options.map((option) => (
                <motion.button
                  key={option}
                  onClick={() => handleSelect(option)}
                  disabled={!!selected}
                  className={`
                    rounded-2xl py-4 px-4 text-sm sm:text-base font-semibold
                    transition-all duration-300 min-h-[56px]
                    ${
                      selected === option
                        ? 'bg-gradient-to-r from-soft-pink-deep to-lavender-deep text-white soft-glow'
                        : 'glass hover:bg-white/80 text-[#6b5b7a]'
                    }
                    disabled:cursor-default
                  `}
                  whileHover={!selected ? { scale: 1.03 } : {}}
                  whileTap={!selected ? { scale: 0.97 } : {}}
                >
                  {option}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {showResult && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center mt-6 text-base sm:text-lg font-bold text-gradient"
                >
                  {question.response}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl p-8 soft-shadow text-center"
          >
            <span className="text-5xl block mb-4">🏆</span>
            <p className="text-lg sm:text-xl font-bold text-[#5a4d68] mb-2">
              Quiz Complete!
            </p>
            <p className="text-sm sm:text-base text-[#8b7a9a] mb-6">
              Result? Tum obviously best ho Didi 😎
            </p>
            <Button onClick={onNext}>Cake Ka Time 🎂</Button>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
