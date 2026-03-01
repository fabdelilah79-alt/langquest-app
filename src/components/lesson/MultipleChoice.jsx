import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function MultipleChoice({ exercise, onAnswer }) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(null)

  const handleSelect = (idx) => {
    if (selected !== null) return
    setSelected(idx)
    const isCorrect = idx === exercise.correct
    onAnswer(isCorrect)
  }

  return (
    <div className="flex-1 flex flex-col">
      <h2 className="text-xl font-bold mb-2">{exercise.question}</h2>
      {exercise.context && (
        <p className="text-white/50 text-sm mb-6 italic">"{exercise.context}"</p>
      )}

      <div className="space-y-3 mt-4">
        {exercise.options.map((option, idx) => {
          let classes = 'w-full p-4 rounded-xl border text-start transition-all duration-300 '
          if (selected === null) {
            classes += 'border-dark-500 bg-dark-700 hover:border-neon-green/50 cursor-pointer active:scale-[0.98]'
          } else if (idx === exercise.correct) {
            classes += 'border-neon-green bg-neon-green/15 neon-glow-green'
          } else if (idx === selected) {
            classes += 'border-neon-red bg-neon-red/15'
          } else {
            classes += 'border-dark-600 bg-dark-800 opacity-40'
          }

          return (
            <motion.button
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleSelect(idx)}
              className={classes}
              disabled={selected !== null}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold shrink-0 ${
                  selected === null ? 'border-dark-500' :
                  idx === exercise.correct ? 'border-neon-green bg-neon-green text-dark-900' :
                  idx === selected ? 'border-neon-red bg-neon-red text-white' : 'border-dark-600'
                }`}>
                  {selected !== null && idx === exercise.correct ? '✓' :
                   selected !== null && idx === selected ? '✗' :
                   String.fromCharCode(65 + idx)}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </motion.button>
          )
        })}
      </div>

      {selected !== null && exercise.explanation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 glass-card p-4"
        >
          <p className="text-white/60 text-sm">{exercise.explanation}</p>
        </motion.div>
      )}
    </div>
  )
}
