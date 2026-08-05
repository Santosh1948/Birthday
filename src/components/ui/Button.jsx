import { motion } from 'framer-motion';

export default function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-gradient-to-r from-soft-pink-deep via-lavender-deep to-sky-deep text-white soft-glow',
    secondary:
      'glass text-[#6b5b7a] border border-white/60 hover:bg-white/70',
    outline:
      'border-2 border-soft-pink-deep/40 text-soft-pink-deep hover:bg-soft-pink/30',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden rounded-full px-8 py-3.5
        text-sm sm:text-base font-semibold tracking-wide
        transition-all duration-300 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed
        min-h-[48px] min-w-[120px]
        ${variants[variant]}
        ${className}
      `}
      whileHover={disabled ? {} : { scale: 1.04, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <motion.span
        className="absolute inset-0 bg-white/20"
        initial={{ scale: 0, opacity: 0.5 }}
        whileTap={{ scale: 2.5, opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.button>
  );
}
