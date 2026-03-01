import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { getExercisesForDay } from '../../data/lessonContent'
import { calculateLessonXP, calculateTotalXP, getStreakMultiplier } from '../../utils/xpCalculator'
import Flashcard from './Flashcard'
import MultipleChoice from './MultipleChoice'
import SentenceOrder from './SentenceOrder'
import FillBlank from './FillBlank'
import ListeningExercise from './ListeningExercise'
import LessonComplete from './LessonComplete'
import ProgressBar from '../common/ProgressBar'
import { X, Clock } from 'lucide-react'

export default function LessonRunner() {
  const { dayId } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { state: user, dispatch: userDispatch } = useUser()
  const { state: challenge, dispatch: challengeDispatch } = useChallenge()

  const dayNum = parseInt(dayId)
  const dayPlan = challenge.plan?.[dayNum - 1]

  const [exercises, setExercises] = useState([])
  const [currentEx, setCurrentEx] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isRunning, setIsRunning] = useState(true)
  const [newWords, setNewWords] = useState([])

  useEffect(() => {
    if (dayPlan) {
      const exs = getExercisesForDay(dayPlan)
      setExercises(exs)
    }
  }, [dayPlan])

  useEffect(() => {
    if (!isRunning || isComplete) return
    const interval = setInterval(() => setTimeElapsed(t => t + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning, isComplete])

  const totalSeconds = (dayPlan?.duration || 20) * 60
  const timeLeft = Math.max(0, totalSeconds - timeElapsed)
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleAnswer = useCallback((isCorrect, word) => {
    setTotalAnswered(t => t + 1)
    if (isCorrect) setCorrectCount(c => c + 1)
    if (word) setNewWords(prev => prev.includes(word) ? prev : [...prev, word])

    setTimeout(() => {
      if (currentEx < exercises.length - 1) {
        setCurrentEx(c => c + 1)
      } else {
        finishLesson()
      }
    }, 1500)
  }, [currentEx, exercises.length])

  const finishLesson = () => {
    setIsRunning(false)
    setIsComplete(true)

    const accuracy = totalAnswered > 0 ? (correctCount + 1) / (totalAnswered + 1) : 0.5
    const baseXP = calculateLessonXP(accuracy, exercises.length)
    const streak = challenge.completedDays.length
    const totalXP = calculateTotalXP(baseXP, streak)

    userDispatch({ type: 'ADD_XP', payload: Math.round(totalXP) })
    userDispatch({ type: 'COMPLETE_LESSON' })
    if (newWords.length > 0) {
      userDispatch({ type: 'ADD_WORDS', payload: newWords })
    }

    challengeDispatch({
      type: 'COMPLETE_DAY',
      payload: {
        day: dayNum,
        progress: {
          completed: true,
          score: accuracy,
          xpEarned: Math.round(totalXP),
          timeSpent: Math.round(timeElapsed / 60),
          tasks: dayPlan?.tasks?.map(t => ({ ...t, completed: true })) || []
        }
      }
    })
  }

  if (!dayPlan) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <p className="text-white/50">{t('common.loading')}</p>
      </div>
    )
  }

  if (isComplete) {
    const accuracy = totalAnswered > 0 ? correctCount / totalAnswered : 0
    const baseXP = calculateLessonXP(accuracy, exercises.length)
    const streak = challenge.completedDays.length
    const totalXP = calculateTotalXP(baseXP, streak)
    const multiplier = getStreakMultiplier(streak)

    return (
      <LessonComplete
        correct={correctCount}
        total={totalAnswered}
        xpEarned={Math.round(totalXP)}
        timeSpent={Math.round(timeElapsed / 60)}
        streakMultiplier={multiplier}
        onContinue={() => navigate('/dashboard')}
      />
    )
  }

  const exercise = exercises[currentEx]
  if (!exercise) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <p className="text-white/50">{t('common.loading')}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      {/* Top Bar */}
      <div className="p-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex-1">
          <ProgressBar
            value={((currentEx + 1) / exercises.length) * 100}
            height="h-2"
            animated
          />
        </div>

        <div className="flex items-center gap-1 text-sm text-white/50 font-mono min-w-[60px] justify-end">
          <Clock size={14} />
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>

      <div className="px-4 mb-2 text-xs text-white/40">
        {t('lesson.exercise', { current: currentEx + 1, total: exercises.length })}
      </div>

      {/* Exercise Area */}
      <div className="flex-1 flex flex-col px-4 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentEx}-${exercise.type}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex-1 flex flex-col"
          >
            {exercise.type === 'flashcard' && (
              <Flashcard exercise={exercise} onAnswer={handleAnswer} />
            )}
            {exercise.type === 'multipleChoice' && (
              <MultipleChoice exercise={exercise} onAnswer={handleAnswer} />
            )}
            {exercise.type === 'sentenceOrder' && (
              <SentenceOrder exercise={exercise} onAnswer={handleAnswer} />
            )}
            {exercise.type === 'fillBlank' && (
              <FillBlank exercise={exercise} onAnswer={handleAnswer} />
            )}
            {exercise.type === 'listening' && (
              <ListeningExercise exercise={exercise} onAnswer={handleAnswer} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
