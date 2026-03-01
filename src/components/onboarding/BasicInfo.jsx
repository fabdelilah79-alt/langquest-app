import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useUser } from '../../context/UserContext'
import Button from '../common/Button'

const LANGUAGES = [
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
]

export default function BasicInfo({ onNext }) {
  const { t, i18n } = useTranslation()
  const { state, dispatch } = useUser()
  const [name, setName] = useState(state.name || '')
  const [nativeLang, setNativeLang] = useState(state.nativeLanguage || 'ar')
  const [age, setAge] = useState(state.age || '')

  const handleNext = () => {
    if (!name.trim()) return
    dispatch({
      type: 'SET_PROFILE',
      payload: { name: name.trim(), nativeLanguage: nativeLang, age: age ? parseInt(age) : null }
    })
    i18n.changeLanguage(nativeLang)
    localStorage.setItem('lang', nativeLang)
    onNext()
  }

  return (
    <div className="flex-1 flex flex-col px-6 pb-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('onboarding.basicInfo.title')}</h1>
        <p className="text-white/60 text-lg">{t('onboarding.basicInfo.subtitle')}</p>
      </div>

      <div className="space-y-6 flex-1">
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            {t('onboarding.basicInfo.name')}
          </label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t('onboarding.basicInfo.namePlaceholder')}
            className="w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors text-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            {t('onboarding.basicInfo.nativeLanguage')}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => setNativeLang(lang.code)}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 ${
                  nativeLang === lang.code
                    ? 'border-neon-green bg-neon-green/10 neon-glow-green'
                    : 'border-dark-500 bg-dark-700 hover:border-dark-500/80'
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className="font-medium">{lang.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            {t('onboarding.basicInfo.age')}
          </label>
          <input
            type="number"
            value={age}
            onChange={e => setAge(e.target.value)}
            placeholder={t('onboarding.basicInfo.agePlaceholder')}
            min="5"
            max="99"
            className="w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors text-lg"
          />
        </div>
      </div>

      <div className="mt-8">
        <Button onClick={handleNext} disabled={!name.trim()} glow className="w-full">
          {t('onboarding.next')}
        </Button>
      </div>
    </div>
  )
}
