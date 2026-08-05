import { motion } from 'framer-motion';
import { pageTransition } from '../../animations/variants';

export default function PageWrapper({ children, className = '' }) {
  return (
    <motion.section
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-16 sm:py-20 ${className}`}
    >
      <div className="relative z-10 w-full max-w-4xl mx-auto">{children}</div>
    </motion.section>
  );
}
