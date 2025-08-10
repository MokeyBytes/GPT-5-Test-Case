import { motion } from 'framer-motion'

/*
  Card
  - Simple interactive card with hover lift, shadow, and scale.
  - Uses a free placeholder image from picsum.photos, keeping the demo zero-cost.
*/
export default function Card({ index }) {
  // Use a stable seed so images always load and stay consistent across refreshes
  const primarySrc = `https://picsum.photos/seed/design-playground-${index}/600/450`
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group overflow-hidden rounded-xl border border-gray-200/70 dark:border-white/10 bg-white/70 dark:bg-gray-900/40 backdrop-blur-sm shadow-sm hover:shadow-lg transition-shadow"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={primarySrc}
          alt={`Placeholder design ${index + 1}`}
          // Fallback once in case the primary URL fails for any reason
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = `https://picsum.photos/600/450?random=${index + 1}`
          }}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Concept #{index + 1}</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Hover to feel motion. Clean spacing, soft translucency, and smooth shadows add depth.
        </p>
      </div>
    </motion.article>
  )
}
