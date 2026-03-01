import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { getLevelFromXP } from '../../utils/xpCalculator'
import { Share2, Copy, Check } from 'lucide-react'
import Button from '../common/Button'

export default function ShareCard() {
  const { t } = useTranslation()
  const { state: user } = useUser()
  const { state: challenge } = useChallenge()
  const cardRef = useRef(null)
  const [copied, setCopied] = useState(false)

  const levelInfo = getLevelFromXP(user.totalXP)
  const completedCount = challenge.completedDays.length
  const totalDays = challenge.challengeDays
  const progress = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0

  const streak = calculateStreak(challenge.completedDays, challenge.startDate)

  const shareText = [
    `LangQuest - ${t('app.tagline')}`,
    `Day ${completedCount}/${totalDays} (${progress}%)`,
    `Streak: ${streak} days`,
    `Level: ${t(`levels.${levelInfo.level}`)}`,
    `XP: ${user.totalXP.toLocaleString()}`,
    `Words: ${user.wordsLearned.length}`,
  ].join('\n')

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'LangQuest Progress', text: shareText })
      } catch {
        // user cancelled share
      }
    } else {
      handleCopy()
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard failed
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mb-6"
    >
      <h2 className="text-lg font-bold mb-3">{t('share.title')}</h2>

      {/* Visual Share Card */}
      <div
        ref={cardRef}
        className="glass-card p-5 mb-3 bg-gradient-to-br from-dark-800 to-dark-900 border border-neon-green/20"
      >
        <div className="text-center mb-4">
          <h3 className="text-xl font-black text-neon-green">LangQuest</h3>
          <p className="text-white/40 text-xs">{t('app.tagline')}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <div className="text-2xl font-black">{progress}%</div>
            <div className="text-white/40 text-[10px]">{t('stats.completionRate')}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-orange-400">{streak}</div>
            <div className="text-white/40 text-[10px]">{t('stats.currentStreak')}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-neon-purple">{user.totalXP.toLocaleString()}</div>
            <div className="text-white/40 text-[10px]">XP</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm border-t border-white/10 pt-3">
          <span className="text-white/50">{t(`levels.${levelInfo.level}`)}</span>
          <span className="text-white/50">{user.wordsLearned.length} {t('dictionary.title').toLowerCase()}</span>
        </div>
      </div>

      {/* Share/Copy Buttons */}
      <div className="flex gap-2">
        <Button onClick={handleShare} className="flex-1" icon={<Share2 size={16} />}>
          {t('share.shareProgress')}
        </Button>
        <button
          onClick={handleCopy}
          className="glass-card px-4 flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
        >
          {copied ? <Check size={16} className="text-neon-green" /> : <Copy size={16} />}
        </button>
      </div>
    </motion.div>
  )
}

function calculateStreak(completedDays, startDate) {
  if (!completedDays.length || !startDate) return 0
  const sorted = [...completedDays].sort((a, b) => b - a)
  let streak = 0
  const maxDay = sorted[0]
  for (let d = maxDay; d >= 1; d--) {
    if (sorted.includes(d)) streak++
    else break
  }
  return streak
}
