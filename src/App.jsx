import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedHeader from './components/AnimatedHeader.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import Card from './components/Card.jsx'

/*
  App
  - Houses theme logic and overall layout.
  - Demonstrates:
    • Theme management via class toggles on <html> and a helper .theme-aurora class on <body>.
    • Responsive grid using Tailwind utilities.
    • Framer Motion transitions for polished feel.
*/
export default function App() {
  // Persist theme across reloads using localStorage (no external deps)
  const [mode, setMode] = useState(() => localStorage.getItem('dp-theme') || 'light')

  // Update DOM classes whenever theme changes
  useEffect(() => {
    const root = document.documentElement
    const body = document.body

    // Reset classes
    root.classList.remove('dark')
    body.classList.remove('theme-aurora', 'animate-aurora')

    if (mode === 'dark') {
      root.classList.add('dark')
    } else if (mode === 'aurora') {
      // Aurora uses light text defaults but with animated gradient background
      body.classList.add('theme-aurora')
      // Tailwind animation utility defined in tailwind.config.js
      body.classList.add('animate-aurora')
    }
    localStorage.setItem('dp-theme', mode)
  }, [mode])

  // Prebuild an array of 6 items for the grid
  const cards = useMemo(() => Array.from({ length: 6 }, (_, i) => i), [])

  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      {/* Top navigation / controls */}
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/40 border-b border-gray-200/70 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-primary-500 via-cyan-400 to-emerald-400" aria-hidden />
            <span className="font-semibold tracking-tight">Design Playground</span>
          </div>
          <ThemeToggle mode={mode} onChange={setMode} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <AnimatedHeader />

        {/* Card Grid */}
        <section className="mt-8 sm:mt-12">
          <motion.h2
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-100"
          >
            Interactive Card Grid
          </motion.h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 max-w-2xl">
            Six responsive cards with hover lift and gentle scaling. Images are sourced from free placeholder endpoints.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map((i) => (
              <Card key={i} index={i} />
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-8 text-xs text-gray-600 dark:text-gray-400">
        Built with React, Tailwind CSS, and Framer Motion. No paid services; images from picsum.photos.
      </footer>
    </div>
  )
}
