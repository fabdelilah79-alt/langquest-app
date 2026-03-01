import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import Button from '../common/Button'

const GOALS = [
  { id: 'speaking', icon: '🗣️', color: 'from-emerald-500/20 to-emerald-600/5' },
  { id: 'reading', icon: '📖', color: 'from-blue-500/20 to-blue-600/5' },
  { id: 'writing', icon: '✍️', color: 'from-purple-500/20 to-purple-600/5' },
  { id: 'listening', icon: '👂', color: 'from-amber-500/20 to-amber-600/5' },
  { id: 'grammar', icon: '📐', color: 'from-pink-500/20 to-pink-600/5' },
  { id: 'vocabulary', icon: '🧠', color: 'from-cyan-500/20 to-cyan-600/5' },
  { id: 'business', icon: '💼', color: 'from-orange-500/20 to-orange-600/5' },
  { id: 'testPrep', icon: '🎓', color: 'from-indigo-500/20 to-indigo-600/5' },
]

export default function GoalSelect({ onNext, onBack }) {
  const { t } = useTranslation()
  const { state, dispatch } = useUser()
  const [selected, setSelected] = useState(state.goals || [])

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    )
  }

  const handleNext = () => {
    if (selected.length === 0) return
    dispatch({ type: 'SET_GOALS', payload: selected })
    onNext()
  }

  return (
    <div className="flex-1 flex flex-col px-6 pb-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{t('onboarding.goals.title')}</h1>
        <p className="text-white/60 text-lg">{t('onboarding.goals.subtitle')}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 flex-1">
        {GOALS.map((goal, i) => {
          const isSelected = selected.includes(goal.id)
          return (
            <motion.button
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => toggle(goal.id)}
              className={`relative p-4 rounded-2xl border text-start transition-all duration-300 bg-gradient-to-br ${goal.color} ${
                isSelected
                  ? 'border-neon-green neon-glow-green scale-[0.97]'
                  : 'border-dark-500 hover:border-white/20'
              }`}
            >
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 end-2 w-6 h-6 rounded-full bg-neon-green flex items-center justify-center"
                >
                  <span className="text-dark-900 text-xs font-bold">✓</span>
                </motion.div>
              )}
              <span className="text-3xl block mb-2">{goal.icon}</span>
              <h3 className="font-bold text-sm mb-1">{t(`onboarding.goals.${goal.id}`)}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{t(`onboarding.goals.${goal.id}Desc`)}</p>
            </motion.button>
          )
        })}
      </div>

      <div className="mt-6 flex gap-3">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          {t('onboarding.back')}
        </Button>
        <Button onClick={handleNext} disabled={selected.length === 0} glow className="flex-[2]">
          {t('onboarding.next')}
        </Button>
      </div>
    </div>
  )
}
