import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { getLevelFromXP } from '../../utils/xpCalculator'
import { getDueItems } from '../../utils/spacedRepetition'
import { getMotivationalMessage } from '../../data/motivationalMessages'
import CircularProgress from '../common/CircularProgress'
import Button from '../common/Button'
import Card from '../common/Card'
import WeeklyChallenge from './WeeklyChallenge'
import { Play, Clock, Brain, Star, TrendingUp, Flame, BookOpen, RefreshCw } from 'lucide-react'

export default function Dashboard() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { state: user } = useUser()
  const { state: challenge } = useChallenge()

  const currentDay = challenge.currentDay
  const totalDays = challenge.challengeDays
  const completedCount = challenge.completedDays.length
  const progress = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0

  const todayPlan = challenge.plan?.[currentDay - 1]
  const dayProgress = challenge.dailyProgress?.[currentDay]
  const isCompleted = challenge.completedDays.includes(currentDay)

  const reviewItems = getDueItems(user.reviewItems || [])
  const streak = calculateStreak(challenge.completedDays, challenge.startDate)
  const levelInfo = getLevelFromXP(user.totalXP)
  const motivationKey = getMotivationalMessage(currentDay, totalDays)

  const totalMinutes = Object.values(challenge.dailyProgress || {}).reduce(
    (sum, d) => sum + (d.timeSpent || 0), 0
  )
  const totalHours = Math.floor(totalMinutes / 60)
  const remainMinutes = totalMinutes % 60

  const typeIcons = {
    speaking: '🗣️',
    reading: '📖',
    writing: '✍️',
    listening: '👂',
    grammar: '📐',
    vocabulary: '🧠',
    review: '🔄',
  }

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2"
      >
        <h1 className="text-2xl font-bold">{t('dashboard.greeting', { name: user.name })}</h1>
        <p className="text-white/50 text-sm mt-1">{t(`motivation.${motivationKey}`, { days: totalDays - currentDay })}</p>
      </motion.div>

      {/* Circular Progress + Streak */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col items-center my-8"
      >
        <CircularProgress value={progress} size={180} strokeWidth={10}>
          <div className="text-center">
            <div className="text-3xl font-black">{currentDay}</div>
            <div className="text-white/50 text-xs">
              {t('dashboard.dayOf', { current: currentDay, total: totalDays })}
            </div>
          </div>
        </CircularProgress>

        {streak > 0 && (
          <div className="flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30">
            <Flame size={18} className="text-orange-400" />
            <span className="font-bold text-orange-400">{t('dashboard.streak', { count: streak })}</span>
          </div>
        )}
      </motion.div>

      {/* Today's Lesson */}
      {todayPlan && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-lg font-bold mb-3">{t('dashboard.todayLesson')}</h2>
          <Card neonColor="green" className="mb-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="text-3xl">{typeIcons[todayPlan.type] || '📚'}</span>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{todayPlan.title}</h3>
                <div className="flex items-center gap-3 mt-1 text-sm text-white/50">
                  <span>{t(`plan.types.${todayPlan.type}`)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> {todayPlan.duration} {t('stats.minutes')}
                  </span>
                </div>
              </div>
            </div>

            {todayPlan.tasks && (
              <div className="space-y-2 mb-4">
                {todayPlan.tasks.map((task, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                      isCompleted ? 'border-neon-green bg-neon-green/20' : 'border-dark-500'
                    }`}>
                      {isCompleted && <span className="text-neon-green text-xs">✓</span>}
                    </div>
                    <span className={isCompleted ? 'text-white/40 line-through' : 'text-white/70'}>
                      {task.title} ({task.duration} {t('stats.minutes')})
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Progress bar for the lesson */}
            <div className="h-2 bg-dark-600 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-neon-green to-neon-teal rounded-full transition-all duration-500"
                style={{ width: isCompleted ? '100%' : '0%' }}
              />
            </div>

            <Button
              onClick={() => navigate(`/lesson/${currentDay}`)}
              glow={!isCompleted}
              variant={isCompleted ? 'secondary' : 'primary'}
              className="w-full"
              icon={isCompleted ? null : <Play size={20} />}
            >
              {isCompleted ? t('dashboard.completed') : t('dashboard.startLesson')}
            </Button>
          </Card>
        </motion.div>
      )}

      {/* Quick Review */}
      {reviewItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-6"
        >
          <button
            onClick={() => navigate(`/lesson/${currentDay}?review=1`)}
            className="glass-card p-4 w-full flex items-center gap-3 neon-border-blue hover:bg-dark-700/50 transition-colors"
          >
            <RefreshCw size={22} className="text-neon-blue" />
            <div className="flex-1 text-left">
              <p className="font-bold text-sm">{t('dashboard.quickReview')}</p>
              <p className="text-white/40 text-xs">{reviewItems.length} items due for review</p>
            </div>
            <Play size={16} className="text-neon-blue" />
          </button>
        </motion.div>
      )}

      {/* Weekly Challenge */}
      <WeeklyChallenge />

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 gap-3"
      >
        <div className="glass-card p-4">
          <Clock size={20} className="text-neon-teal mb-2" />
          <div className="text-xs text-white/40 mb-1">{t('dashboard.stats.totalTime')}</div>
          <div className="font-bold">{t('dashboard.stats.hours', { h: totalHours, m: remainMinutes })}</div>
        </div>
        <div className="glass-card p-4">
          <Brain size={20} className="text-neon-blue mb-2" />
          <div className="text-xs text-white/40 mb-1">{t('dashboard.stats.newWords')}</div>
          <div className="font-bold">{t('dashboard.stats.words', { count: user.wordsLearned.length })}</div>
        </div>
        <div className="glass-card p-4">
          <Star size={20} className="text-neon-orange mb-2" />
          <div className="text-xs text-white/40 mb-1">{t('dashboard.stats.xp')}</div>
          <div className="font-bold">{user.totalXP.toLocaleString()}</div>
        </div>
        <div className="glass-card p-4">
          <TrendingUp size={20} className="text-neon-purple mb-2" />
          <div className="text-xs text-white/40 mb-1">{t('dashboard.stats.level')}</div>
          <div className="font-bold">{t(`levels.${levelInfo.level}`)}</div>
        </div>
      </motion.div>
    </div>
  )
}

function calculateStreak(completedDays, startDate) {
  if (!completedDays.length || !startDate) return 0
  const sorted = [...completedDays].sort((a, b) => b - a)
  let streak = 0
  const start = new Date(startDate)
  const today = new Date()
  const daysSinceStart = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1

  for (let d = daysSinceStart; d >= 1; d--) {
    if (sorted.includes(d)) {
      streak++
    } else {
      break
    }
  }
  return streak
}
