import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Button from '../common/Button'

export default function ChallengeSummary({ days, goals, minutes, level, onStart, onBack }) {
  const { t } = useTranslation()

  const goalLabels = goals.map(g => t(`onboarding.goals.${g}`))

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col items-center justify-center"
      >
        <div className="text-6xl mb-6">🎯</div>

        <h1 className="text-2xl font-bold text-center mb-2">
          {t('challenge.summary.title')}
        </h1>
        <h2 className="text-3xl font-black text-neon-green mb-8">
          {t('challenge.summary.challengeDays', { days })}
        </h2>

        <div className="w-full max-w-sm space-y-4">
          <div className="glass-card p-4">
            <div className="text-white/50 text-sm mb-1">{t('challenge.summary.yourGoals')}</div>
            <div className="flex flex-wrap gap-2">
              {goalLabels.map((label, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-neon-green/10 text-neon-green text-sm border border-neon-green/30">
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card p-4 flex items-center justify-between">
            <span className="text-white/50 text-sm">{t('challenge.summary.dailyTime')}</span>
            <span className="font-bold text-neon-green">
              {t('challenge.summary.minutes', { count: minutes })}
            </span>
          </div>

          <div className="glass-card p-4 flex items-center justify-between">
            <span className="text-white/50 text-sm">{t('challenge.summary.level')}</span>
            <span className="font-bold">{t(`levels.${level}`)}</span>
          </div>
        </div>
      </motion.div>

      <div className="space-y-3 mt-8">
        <Button onClick={onStart} glow className="w-full text-xl">
          🔥 {t('challenge.summary.startButton')}
        </Button>
        <Button variant="ghost" onClick={onBack} className="w-full">
          {t('onboarding.back')}
        </Button>
      </div>
    </div>
  )
}
