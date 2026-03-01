import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Button from '../common/Button'

export default function Flashcard({ exercise, onAnswer }) {
  const { t } = useTranslation()
  const [flipped, setFlipped] = useState(false)
  const [answered, setAnswered] = useState(false)

  const handleFlip = () => {
    if (!answered) setFlipped(f => !f)
  }

  const handleKnow = () => {
    setAnswered(true)
    onAnswer(true, exercise.word)
  }

  const handleReview = () => {
    setAnswered(true)
    onAnswer(false, exercise.word)
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center">
      {/* Flashcard */}
      <div
        className="flip-card w-full max-w-sm h-64 cursor-pointer mb-8"
        onClick={handleFlip}
      >
        <div className={`flip-card-inner w-full h-full relative ${flipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div className="flip-card-front absolute inset-0 glass-card neon-border-green flex flex-col items-center justify-center p-6">
            <span className="text-4xl font-black mb-4">{exercise.word}</span>
            {exercise.pronunciation && (
              <span className="text-white/40 text-sm mb-2">{exercise.pronunciation}</span>
            )}
            <span className="text-white/30 text-sm">{t('lesson.flashcard.tapToFlip')}</span>
          </div>

          {/* Back */}
          <div className="flip-card-back absolute inset-0 glass-card neon-border-blue flex flex-col items-center justify-center p-6">
            <span className="text-3xl font-bold mb-3">{exercise.translation}</span>
            {exercise.pronunciation && (
              <span className="text-white/40 text-sm mb-3">/{exercise.pronunciation}/</span>
            )}
            {exercise.example && (
              <p className="text-white/50 text-sm text-center italic">"{exercise.example}"</p>
            )}
          </div>
        </div>
      </div>

      {/* Buttons - show after flip */}
      {flipped && !answered && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 w-full max-w-sm"
        >
          <Button variant="danger" onClick={handleReview} className="flex-1">
            ✗ {t('lesson.flashcard.reviewIt')}
          </Button>
          <Button onClick={handleKnow} className="flex-1">
            ✓ {t('lesson.flashcard.knowIt')}
          </Button>
        </motion.div>
      )}
    </div>
  )
}
