import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { levelTestQuestions } from '../../data/levelTestQuestions'
import Button from '../common/Button'
import ProgressBar from '../common/ProgressBar'

function getLevelFromScore(score) {
  if (score <= 2) return 'absoluteBeginner'
  if (score <= 5) return 'beginner'
  if (score <= 8) return 'intermediate'
  return 'advanced'
}

export default function PlacementTest({ onNext, onBack, onSkip }) {
  const { t } = useTranslation()
  const { dispatch } = useUser()
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [started, setStarted] = useState(false)

  const question = levelTestQuestions[currentQ]

  const handleAnswer = (idx) => {
    if (answered !== null) return
    setAnswered(idx)
    const isCorrect = idx === question.correct
    if (isCorrect) setScore(s => s + 1)

    setTimeout(() => {
      if (currentQ < levelTestQuestions.length - 1) {
        setCurrentQ(q => q + 1)
        setAnswered(null)
      } else {
        const finalScore = isCorrect ? score + 1 : score
        const level = getLevelFromScore(finalScore)
        dispatch({ type: 'SET_LEVEL', payload: level })
        setShowResult(true)
      }
    }, 1200)
  }

  if (!started) {
    return (
      <div className="flex-1 flex flex-col px-6 pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('onboarding.test.title')}</h1>
          <p className="text-white/60 text-lg">{t('onboarding.test.subtitle')}</p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div className="text-8xl mb-4">📝</div>
          <p className="text-white/70 text-center text-lg max-w-sm">
            {t('onboarding.test.subtitle')}
          </p>
        </div>

        <div className="space-y-3 mt-8">
          <Button onClick={() => setStarted(true)} glow className="w-full">
            {t('onboarding.test.takeTest')}
          </Button>
          <Button variant="ghost" onClick={onSkip} className="w-full">
            {t('onboarding.test.skipTest')}
          </Button>
        </div>
      </div>
    )
  }

  if (showResult) {
    const level = getLevelFromScore(score)
    return (
      <div className="flex-1 flex flex-col px-6 pb-8">
        <div className="flex-1 flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="text-center"
          >
            <div className="text-8xl mb-6">🎯</div>
            <h2 className="text-2xl font-bold mb-2">
              {t('onboarding.test.result', { level: t(`levels.${level}`) })}
            </h2>
            <p className="text-white/60 text-lg">
              {score}/{levelTestQuestions.length}
            </p>
          </motion.div>
        </div>
        <Button onClick={onNext} glow className="w-full mt-8">
          {t('onboarding.next')}
        </Button>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col px-6 pb-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white/60 text-sm">
            {t('onboarding.test.question', { current: currentQ + 1, total: levelTestQuestions.length })}
          </span>
          <span className="text-neon-green font-bold">{score}/{currentQ}</span>
        </div>
        <ProgressBar value={((currentQ + 1) / levelTestQuestions.length) * 100} animated />
      </div>

      <div className="flex-1">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-xl font-bold mb-6">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, idx) => {
              let classes = 'w-full p-4 rounded-xl border text-start transition-all duration-300 '
              if (answered === null) {
                classes += 'border-dark-500 bg-dark-700 hover:border-neon-green/50 cursor-pointer'
              } else if (idx === question.correct) {
                classes += 'border-neon-green bg-neon-green/20 neon-glow-green'
              } else if (idx === answered) {
                classes += 'border-neon-red bg-neon-red/20'
              } else {
                classes += 'border-dark-500 bg-dark-700 opacity-50'
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={classes}
                  disabled={answered !== null}
                >
                  <span className="font-medium">{option}</span>
                </button>
              )
            })}
          </div>

          {answered !== null && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-white/60 text-sm glass-card p-3"
            >
              {question.explanation}
            </motion.p>
          )}
        </motion.div>
      </div>
    </div>
  )
}
