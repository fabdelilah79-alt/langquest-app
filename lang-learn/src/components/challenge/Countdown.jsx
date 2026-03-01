import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'

export default function Countdown({ onDone }) {
  const { t } = useTranslation()
  const [count, setCount] = useState(3)

  useEffect(() => {
    if (count === 0) {
      const timer = setTimeout(onDone, 800)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => setCount(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [count, onDone])

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center"
        >
          {count > 0 ? (
            <span className="text-[150px] font-black text-neon-green drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              {count}
            </span>
          ) : (
            <div>
              <span className="text-[80px] font-black text-neon-green drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                {t('challenge.countdown.go')}
              </span>
              <div className="text-6xl mt-4">🔥</div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
