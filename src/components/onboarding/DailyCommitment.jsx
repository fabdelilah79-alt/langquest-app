import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import Button from '../common/Button'

const TIME_OPTIONS = [10, 15, 20, 30, 45, 60]

const MESSAGE_MAP = {
  10: 'msg10',
  15: 'msg15',
  20: 'msg20',
  30: 'msg30',
  45: 'msg45',
  60: 'msg60',
}

export default function DailyCommitment({ onFinish, onBack }) {
  const { t } = useTranslation()
  const { state, dispatch } = useUser()
  const [minutes, setMinutes] = useState(state.dailyMinutes || 20)

  const handleFinish = () => {
    dispatch({ type: 'SET_DAILY_MINUTES', payload: minutes })
    onFinish()
  }

  const msgKey = MESSAGE_MAP[minutes] || 'msg20'

  return (
    <div className="flex-1 flex flex-col px-6 pb-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('onboarding.commitment.title')}</h1>
        <p className="text-white/60 text-lg">{t('onboarding.commitment.subtitle')}</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          key={minutes}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-10"
        >
          <div className="text-7xl font-black text-neon-green mb-2">{minutes}</div>
          <div className="text-xl text-white/60">{t('onboarding.commitment.minutes', { count: minutes })}</div>
        </motion.div>

        <div className="w-full max-w-sm">
          <div className="flex justify-between mb-3">
            {TIME_OPTIONS.map(opt => (
              <button
                key={opt}
                onClick={() => setMinutes(opt)}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  minutes === opt
                    ? 'bg-neon-green text-dark-900 scale-110 neon-glow-green'
                    : 'bg-dark-700 text-white/50 hover:bg-dark-600'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="relative mt-2 h-2 bg-dark-700 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 start-0 bg-gradient-to-r from-neon-green to-neon-teal rounded-full"
              animate={{ width: `${((TIME_OPTIONS.indexOf(minutes) + 1) / TIME_OPTIONS.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={msgKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8 glass-card p-4 text-center max-w-sm"
          >
            <p className="text-white/80 text-lg">{t(`onboarding.commitment.${msgKey}`)}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex gap-3">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          {t('onboarding.back')}
        </Button>
        <Button onClick={handleFinish} glow className="flex-[2]">
          {t('onboarding.finish')}
        </Button>
      </div>
    </div>
  )
}
