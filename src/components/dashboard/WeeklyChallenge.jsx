import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import ProgressBar from '../common/ProgressBar'
import { Trophy, Zap } from 'lucide-react'

const CHALLENGE_TYPES = [
  { type: 'learnWords', target: 50, bonusXP: 200, getProgress: (user) => user.wordsLearned.length },
  { type: 'perfectDays', target: 5, bonusXP: 200, getProgress: (_, challenge) => challenge.completedDays.length },
  { type: 'studyMinutes', target: 150, bonusXP: 200, getProgress: (_, challenge) => {
    const progress = challenge.dailyProgress || {}
    return Object.values(progress).reduce((sum, d) => sum + (d.timeSpent || 0), 0)
  }},
]

function getWeekNumber() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 1)
  return Math.ceil(((now - start) / 86400000 + start.getDay() + 1) / 7)
}

function getChallengeForWeek(weekNumber) {
  return CHALLENGE_TYPES[weekNumber % CHALLENGE_TYPES.length]
}

export default function WeeklyChallenge() {
  const { t } = useTranslation()
  const { state: user, dispatch: userDispatch } = useUser()
  const { state: challenge, dispatch: challengeDispatch } = useChallenge()

  const weekNum = getWeekNumber()
  const challengeDef = getChallengeForWeek(weekNum)
  const current = challengeDef.getProgress(user, challenge)
  const isCompleted = current >= challengeDef.target
  const progressPct = Math.min(100, Math.round((current / challengeDef.target) * 100))

  useEffect(() => {
    const wc = challenge.weeklyChallenge
    if (!wc || wc.type !== challengeDef.type) {
      challengeDispatch({
        type: 'SET_WEEKLY_CHALLENGE',
        payload: { type: challengeDef.type, target: challengeDef.target, current: 0, bonusXP: challengeDef.bonusXP },
      })
    }
  }, [challengeDef.type, challengeDef.target, challengeDef.bonusXP, challenge.weeklyChallenge, challengeDispatch])

  useEffect(() => {
    if (isCompleted && challenge.weeklyChallenge && !challenge.weeklyChallenge.claimed) {
      userDispatch({ type: 'ADD_XP', payload: challengeDef.bonusXP })
      challengeDispatch({
        type: 'UPDATE_WEEKLY_CHALLENGE',
        payload: { current, claimed: true },
      })
    }
  }, [isCompleted, current, challengeDef.bonusXP, challenge.weeklyChallenge, userDispatch, challengeDispatch])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="mb-6"
    >
      <h2 className="text-lg font-bold mb-3">{t('weeklyChallenge.title')}</h2>
      <div className={`glass-card p-4 ${isCompleted ? 'neon-border-green' : ''}`}>
        <div className="flex items-center gap-3 mb-3">
          {isCompleted ? (
            <Trophy size={24} className="text-neon-orange" />
          ) : (
            <Zap size={24} className="text-neon-blue" />
          )}
          <div className="flex-1">
            <p className="font-medium text-sm">
              {t(`weeklyChallenge.${challengeDef.type}`, { count: challengeDef.target })}
            </p>
            {isCompleted ? (
              <p className="text-neon-green text-xs font-bold">{t('weeklyChallenge.completed')}</p>
            ) : (
              <p className="text-white/40 text-xs">
                {t('weeklyChallenge.progress', { current: Math.min(current, challengeDef.target), target: challengeDef.target })}
              </p>
            )}
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-neon-purple">
              {t('weeklyChallenge.bonusXP', { xp: challengeDef.bonusXP })}
            </span>
          </div>
        </div>
        <ProgressBar value={progressPct} animated color={isCompleted ? 'green' : 'blue'} />
      </div>
    </motion.div>
  )
}
