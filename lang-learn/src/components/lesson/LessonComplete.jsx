import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Button from '../common/Button'
import { Trophy, Target, Clock, Zap, Flame } from 'lucide-react'

export default function LessonComplete({ correct, total, xpEarned, timeSpent, streakMultiplier, onContinue }) {
  const { t } = useTranslation()
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
        className="text-8xl mb-6"
      >
        🎉
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-3xl font-black mb-8 text-neon-green"
      >
        {t('lesson.complete.title')}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-sm space-y-3 mb-8"
      >
        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Target size={20} className="text-neon-green" />
            <span className="text-white/60">{t('lesson.complete.accuracy')}</span>
          </div>
          <span className="font-bold text-xl">{accuracy}%</span>
        </div>

        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy size={20} className="text-neon-green" />
            <span className="text-white/60">{t('lesson.complete.correct')}</span>
          </div>
          <span className="font-bold text-xl">{correct}/{total}</span>
        </div>

        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap size={20} className="text-neon-orange" />
            <span className="text-white/60">{t('lesson.complete.xpEarned')}</span>
          </div>
          <span className="font-bold text-xl text-neon-orange">+{xpEarned}</span>
        </div>

        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock size={20} className="text-neon-blue" />
            <span className="text-white/60">{t('lesson.complete.timeSpent')}</span>
          </div>
          <span className="font-bold">{timeSpent} {t('stats.minutes')}</span>
        </div>

        {streakMultiplier > 1 && (
          <div className="glass-card p-4 flex items-center justify-between neon-border-green">
            <div className="flex items-center gap-3">
              <Flame size={20} className="text-orange-400" />
              <span className="text-white/60">{t('lesson.complete.streakBonus')}</span>
            </div>
            <span className="font-bold text-orange-400">x{streakMultiplier}</span>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="w-full max-w-sm"
      >
        <Button onClick={onContinue} glow className="w-full">
          {t('lesson.complete.continue')}
        </Button>
      </motion.div>
    </div>
  )
}
