import { motion } from 'framer-motion'

/*
  AnimatedHeader
  - Large, animated gradient title with subtle entry motion.
  - Demonstrates Framer Motion for opacity/position and Tailwind for gradient text.
*/
export default function AnimatedHeader() {
  return (
    <div className="relative overflow-hidden rounded-2xl p-8 sm:p-12 bg-gradient-to-br from-primary-600/20 via-cyan-400/10 to-emerald-400/10 border border-white/10 dark:border-white/5">
      {/* Animated gradient bar in the background for extra flair */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="pointer-events-none absolute -inset-1 bg-gradient-to-r from-primary-500 via-cyan-400 to-emerald-400 opacity-10 blur-2xl"
      />

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-cyan-400 to-emerald-400">
          Design Playground
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative z-10 mt-3 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-gray-300"
      >
        Explore modern UI concepts with responsive layouts, theme switching, and silky-smooth micro-interactions.
      </motion.p>
    </div>
  )
}
