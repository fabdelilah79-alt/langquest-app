import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useUser } from '../../context/UserContext'
import Button from '../common/Button'
import Card from '../common/Card'

const LEVELS = [
  { id: 'absoluteBeginner', icon: '🌱', color: 'green' },
  { id: 'beginner', icon: '🌿', color: 'green' },
  { id: 'intermediate', icon: '🌳', color: 'blue' },
  { id: 'advanced', icon: '🏔️', color: 'purple' },
]

export default function LevelSelect({ onNext, onBack }) {
  const { t } = useTranslation()
  const { state, dispatch } = useUser()
  const [selected, setSelected] = useState(state.level || '')

  const handleNext = () => {
    if (!selected) return
    dispatch({ type: 'SET_LEVEL', payload: selected })
    onNext()
  }

  return (
    <div className="flex-1 flex flex-col px-6 pb-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('onboarding.level.title')}</h1>
        <p className="text-white/60 text-lg">{t('onboarding.level.subtitle')}</p>
      </div>

      <div className="space-y-4 flex-1">
        {LEVELS.map(level => (
          <Card
            key={level.id}
            neonColor={level.color}
            selected={selected === level.id}
            onClick={() => setSelected(level.id)}
            hoverable
            className="cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl">{level.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-bold">{t(`onboarding.level.${level.id}`)}</h3>
                <p className="text-white/50 text-sm">{t(`onboarding.level.${level.id}Desc`)}</p>
              </div>
              {selected === level.id && (
                <div className="w-8 h-8 rounded-full bg-neon-green flex items-center justify-center">
                  <span className="text-dark-900 font-bold">✓</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex gap-3">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          {t('onboarding.back')}
        </Button>
        <Button onClick={handleNext} disabled={!selected} glow className="flex-[2]">
          {t('onboarding.next')}
        </Button>
      </div>
    </div>
  )
}
