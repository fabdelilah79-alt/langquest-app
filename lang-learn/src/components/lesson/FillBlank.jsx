import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function FillBlank({ exercise, onAnswer }) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(null)

  const handleSelect = (idx) => {
    if (selected !== null) return
    setSelected(idx)
    const isCorrect = idx === exercise.correct
    onAnswer(isCorrect)
  }

  const parts = exercise.sentence.split('___')

  return (
    <div className="flex-1 flex flex-col">
      <h2 className="text-xl font-bold mb-6">{t('lesson.fillBlank.fill')}</h2>

      {/* Sentence with blank */}
      <div className="glass-card p-6 mb-8 text-center">
        <p className="text-lg leading-relaxed">
          {parts[0]}
          <span className={`inline-block min-w-[80px] mx-1 px-3 py-1 rounded-lg border-2 border-dashed font-bold ${
            selected === null
              ? 'border-neon-green/50 text-neon-green'
              : selected === exercise.correct
              ? 'border-neon-green bg-neon-green/20 text-neon-green'
              : 'border-neon-red bg-neon-red/20 text-neon-red'
          }`}>
            {selected !== null ? exercise.options[selected] : '___'}
          </span>
          {parts[1]}
        </p>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {exercise.options.map((option, idx) => {
          let classes = 'p-4 rounded-xl border text-center font-medium transition-all duration-300 '
          if (selected === null) {
            classes += 'border-dark-500 bg-dark-700 hover:border-neon-green/50 cursor-pointer active:scale-[0.97]'
          } else if (idx === exercise.correct) {
            classes += 'border-neon-green bg-neon-green/15'
          } else if (idx === selected) {
            classes += 'border-neon-red bg-neon-red/15'
          } else {
            classes += 'border-dark-600 bg-dark-800 opacity-40'
          }

          return (
            <motion.button
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleSelect(idx)}
              className={classes}
              disabled={selected !== null}
            >
              {option}
            </motion.button>
          )
        })}
      </div>

      {selected !== null && exercise.explanation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 glass-card p-4"
        >
          <p className="text-white/60 text-sm">{exercise.explanation}</p>
        </motion.div>
      )}
    </div>
  )
}
