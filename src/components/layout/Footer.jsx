import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative z-10 py-6 text-center"
    >
      <p className="text-xs sm:text-sm text-[#9b8aa8] font-medium">
        Made with <span className="text-soft-pink-deep">❤️</span> by your little brother.
      </p>
    </motion.footer>
  );
}
