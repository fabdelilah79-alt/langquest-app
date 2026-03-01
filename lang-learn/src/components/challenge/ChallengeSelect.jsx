import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { generatePlan } from '../../utils/planGenerator'
import Button from '../common/Button'
import Card from '../common/Card'
import ChallengeSummary from './ChallengeSummary'
import Countdown from './Countdown'

const CHALLENGES = [
  { days: 30, color: 'green', icon: '🟢', intensity: 8 },
  { days: 60, color: 'blue', icon: '🔵', intensity: 6 },
  { days: 90, color: 'purple', icon: '🟣', intensity: 4 },
]

export default function ChallengeSelect() {
  const { t } = useTranslation()
  const { state: user } = useUser()
  const { dispatch: challengeDispatch } = useChallenge()
  const [selected, setSelected] = useState(null)
  const [showSummary, setShowSummary] = useState(false)
  const [showCountdown, setShowCountdown] = useState(false)

  const handleSelect = (days) => {
    setSelected(days)
  }

  const handleConfirm = () => {
    setShowSummary(true)
  }

  const handleStart = () => {
    setShowSummary(false)
    setShowCountdown(true)
  }

  const handleCountdownDone = () => {
    const plan = generatePlan({
      level: user.level,
      goals: user.goals,
      challengeDays: selected,
      dailyMinutes: user.dailyMinutes,
    })
    challengeDispatch({
      type: 'START_CHALLENGE',
      payload: {
        challengeDays: selected,
        plan,
      }
    })
  }

  if (showCountdown) {
    return <Countdown onDone={handleCountdownDone} />
  }

  if (showSummary) {
    return (
      <ChallengeSummary
        days={selected}
        goals={user.goals}
        minutes={user.dailyMinutes}
        level={user.level}
        onStart={handleStart}
        onBack={() => setShowSummary(false)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('challenge.title')}</h1>
        <p className="text-white/60 text-lg">{t('challenge.subtitle')}</p>
      </div>

      <div className="space-y-4 flex-1">
        {CHALLENGES.map((ch, i) => (
          <motion.div
            key={ch.days}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card
              neonColor={ch.color}
              selected={selected === ch.days}
              onClick={() => handleSelect(ch.days)}
              hoverable
              className="cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl mt-1">{ch.icon}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">
                    {t(`challenge.days${ch.days}.title`)}
                  </h3>
                  <p className="text-neon-green text-sm font-medium mb-2">
                    {t(`challenge.days${ch.days}.subtitle`)}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-white/50 mb-3">
                    <span>{t(`challenge.days${ch.days}.level`)}</span>
                    <span>•</span>
                    <span>{t(`challenge.days${ch.days}.goal`)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">{t(`challenge.days${ch.days}.intensity`)}</span>
                    <div className="flex-1 h-2 bg-dark-600 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          ch.color === 'green' ? 'bg-neon-green' :
                          ch.color === 'blue' ? 'bg-neon-blue' : 'bg-neon-purple'
                        }`}
                        style={{ width: `${ch.intensity * 10}%` }}
                      />
                    </div>
                  </div>
                </div>

                {selected === ch.days && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-8 h-8 rounded-full bg-neon-green flex items-center justify-center shrink-0"
                  >
                    <span className="text-dark-900 font-bold">✓</span>
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-8">
        <Button
          onClick={handleConfirm}
          disabled={!selected}
          glow
          className="w-full"
        >
          {t('onboarding.next')}
        </Button>
      </div>
    </div>
  )
}
