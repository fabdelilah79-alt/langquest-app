import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { achievements } from '../../data/achievements'

export default function AchievementGrid() {
  const { t } = useTranslation()
  const { state: user } = useUser()
  const { state: challenge } = useChallenge()

  const stats = useMemo(() => ({
    completedLessons: user.completedLessons,
    wordsLearned: user.wordsLearned.length,
    totalXP: user.totalXP,
    completedDays: challenge.completedDays.length,
    challengeDays: challenge.challengeDays,
    streak: calculateStreak(challenge.completedDays),
  }), [user, challenge])

  const unlockedCount = achievements.filter(a => a.condition(stats)).length

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{t('achievements.title')}</h1>
        <span className="text-neon-green font-bold">
          {unlockedCount}/{achievements.length} {t('achievements.unlocked')}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {achievements.map((achievement, i) => {
          const isUnlocked = achievement.condition(stats)
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`glass-card p-4 text-center transition-all duration-300 ${
                isUnlocked
                  ? 'neon-border-green'
                  : 'opacity-40 grayscale'
              }`}
            >
              <div className="text-4xl mb-2">
                {isUnlocked ? achievement.icon : '🔒'}
              </div>
              <h3 className="font-bold text-sm mb-1">
                {t(`achievements.${achievement.id}`)}
              </h3>
              <p className="text-white/40 text-xs">
                {t(`achievements.${achievement.id}Desc`)}
              </p>
              {isUnlocked && (
                <div className="mt-2 px-2 py-1 rounded-full bg-neon-green/10 text-neon-green text-xs inline-block">
                  +{achievement.xpReward} XP
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

function calculateStreak(completedDays) {
  if (!completedDays.length) return 0
  const sorted = [...completedDays].sort((a, b) => b - a)
  let streak = 0
  const maxDay = sorted[0]
  for (let d = maxDay; d >= 1; d--) {
    if (sorted.includes(d)) streak++
    else break
  }
  return streak
}
