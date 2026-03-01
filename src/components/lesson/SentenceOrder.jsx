import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function SentenceOrder({ exercise, onAnswer }) {
  const { t } = useTranslation()
  const [placed, setPlaced] = useState([])
  const [remaining, setRemaining] = useState([...exercise.scrambled])
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleWordClick = (word, idx) => {
    if (checked) return
    setPlaced(p => [...p, word])
    setRemaining(r => r.filter((_, i) => i !== idx))
  }

  const handlePlacedClick = (word, idx) => {
    if (checked) return
    setRemaining(r => [...r, word])
    setPlaced(p => p.filter((_, i) => i !== idx))
  }

  const handleCheck = () => {
    const answer = placed.join(' ')
    const correct = answer === exercise.correctSentence
    setIsCorrect(correct)
    setChecked(true)
    onAnswer(correct)
  }

  const canCheck = remaining.length === 0 && placed.length > 0

  return (
    <div className="flex-1 flex flex-col">
      <h2 className="text-xl font-bold mb-2">{t('lesson.sentenceOrder.arrange')}</h2>
      {exercise.hint && (
        <p className="text-white/50 text-sm mb-6">{exercise.hint}</p>
      )}

      {/* Answer area */}
      <div className={`min-h-[80px] rounded-xl border-2 border-dashed p-3 mb-6 flex flex-wrap gap-2 transition-colors ${
        checked
          ? isCorrect ? 'border-neon-green bg-neon-green/5' : 'border-neon-red bg-neon-red/5'
          : 'border-dark-500 bg-dark-800/50'
      }`}>
        {placed.length === 0 && (
          <span className="text-white/20 text-sm m-auto">...</span>
        )}
        {placed.map((word, idx) => (
          <motion.button
            key={`placed-${idx}`}
            layout
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={() => handlePlacedClick(word, idx)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              checked
                ? isCorrect ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' : 'bg-neon-red/20 text-neon-red border border-neon-red/30'
                : 'bg-neon-green/10 text-neon-green border border-neon-green/30 cursor-pointer hover:bg-neon-green/20'
            }`}
            disabled={checked}
          >
            {word}
          </motion.button>
        ))}
      </div>

      {/* Word bank */}
      <div className="flex flex-wrap gap-2 mb-6">
        {remaining.map((word, idx) => (
          <motion.button
            key={`remain-${idx}`}
            layout
            whileTap={{ scale: 0.95 }}
            onClick={() => handleWordClick(word, idx)}
            className="px-4 py-2 rounded-lg bg-dark-700 border border-dark-500 font-medium text-sm hover:border-neon-green/50 cursor-pointer transition-colors"
            disabled={checked}
          >
            {word}
          </motion.button>
        ))}
      </div>

      {/* Check / Result */}
      {canCheck && !checked && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleCheck}
          className="w-full py-4 rounded-xl bg-neon-green text-dark-900 font-bold text-lg transition-all hover:brightness-110"
        >
          {t('common.confirm')}
        </motion.button>
      )}

      {checked && !isCorrect && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-4 mt-2"
        >
          <p className="text-neon-green text-sm font-medium">{exercise.correctSentence}</p>
        </motion.div>
      )}
    </div>
  )
}
