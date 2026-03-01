import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'

export default function ListeningExercise({ exercise, onAnswer }) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(null)
  const [played, setPlayed] = useState(false)

  const handlePlay = () => {
    setPlayed(true)
    // In a real app, this would play audio via Web Audio API or an <audio> element
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(exercise.audioText)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  const handleSelect = (idx) => {
    if (selected !== null) return
    setSelected(idx)
    const isCorrect = idx === exercise.correct
    onAnswer(isCorrect)
  }

  return (
    <div className="flex-1 flex flex-col">
      <h2 className="text-xl font-bold mb-6">{t('lesson.listening.whatHeard')}</h2>

      {/* Play Button */}
      <div className="flex justify-center mb-8">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handlePlay}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
            played
              ? 'bg-neon-blue/20 border-2 border-neon-blue neon-glow-blue'
              : 'bg-neon-blue/10 border-2 border-neon-blue/50 animate-glow-pulse'
          }`}
          style={!played ? { '--tw-shadow-color': 'rgba(59, 130, 246, 0.4)' } : {}}
        >
          <Volume2 size={40} className="text-neon-blue" />
        </motion.button>
      </div>

      <p className="text-center text-white/40 text-sm mb-6">
        {t('lesson.listening.play')}
      </p>

      {/* Options */}
      <div className="space-y-3">
        {exercise.options.map((option, idx) => {
          let classes = 'w-full p-4 rounded-xl border text-start transition-all duration-300 '
          if (selected === null) {
            classes += 'border-dark-500 bg-dark-700 hover:border-neon-blue/50 cursor-pointer'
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleSelect(idx)}
              className={classes}
              disabled={selected !== null}
            >
              <span className="font-medium">{option}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
