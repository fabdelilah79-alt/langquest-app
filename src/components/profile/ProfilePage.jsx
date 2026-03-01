import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { useTheme } from '../../context/ThemeContext'
import { getLevelFromXP } from '../../utils/xpCalculator'
import useNotification from '../../hooks/useNotification'
import Button from '../common/Button'
import ProgressBar from '../common/ProgressBar'
import Modal from '../common/Modal'
import { User, Bell, Globe, Moon, Sun, RotateCcw, BookOpen, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
]

export default function ProfilePage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { state: user, dispatch: userDispatch } = useUser()
  const { state: challenge, dispatch: challengeDispatch } = useChallenge()
  const { state: theme, dispatch: themeDispatch } = useTheme()
  const [showResetModal, setShowResetModal] = useState(false)
  const { isSupported: notifSupported, permission, requestPermission, scheduleReminder } = useNotification()

  useEffect(() => {
    if (permission === 'granted' && user.reminderTime) {
      scheduleReminder(user.reminderTime)
    }
  }, [user.reminderTime, permission, scheduleReminder])

  const handleReminderChange = async (e) => {
    const time = e.target.value
    userDispatch({ type: 'SET_REMINDER_TIME', payload: time })
    if (permission !== 'granted') {
      const granted = await requestPermission()
      if (granted) scheduleReminder(time)
    } else {
      scheduleReminder(time)
    }
  }

  const levelInfo = getLevelFromXP(user.totalXP)
  const xpProgress = levelInfo.nextLevelXP > 0
    ? ((user.totalXP - levelInfo.currentLevelXP) / (levelInfo.nextLevelXP - levelInfo.currentLevelXP)) * 100
    : 100

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode)
    localStorage.setItem('lang', langCode)
    document.documentElement.setAttribute('dir', langCode === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', langCode)
  }

  const handleReset = () => {
    challengeDispatch({ type: 'RESET_CHALLENGE' })
    userDispatch({ type: 'RESET' })
    setShowResetModal(false)
  }

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">{t('profile.title')}</h1>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 mb-6 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-green to-neon-teal flex items-center justify-center mx-auto mb-4">
          <User size={36} className="text-dark-900" />
        </div>
        <h2 className="text-xl font-bold mb-1">{user.name}</h2>
        <p className="text-white/40 text-sm mb-4">
          {user.joinDate && t('profile.memberSince', {
            date: new Date(user.joinDate).toLocaleDateString()
          })}
        </p>

        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-white/50">{t('profile.currentLevel')}</span>
          <span className="font-bold text-neon-green">{t(`levels.${levelInfo.level}`)}</span>
        </div>
        <ProgressBar value={xpProgress} animated color="green" />
        <p className="text-white/30 text-xs mt-1">{user.totalXP} / {levelInfo.nextLevelXP} XP</p>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2 mb-6"
      >
        <h2 className="text-lg font-bold mb-3">{t('profile.settings')}</h2>

        {/* Language Selector */}
        <div className="glass-card p-4">
          <div className="flex items-center gap-3 mb-3">
            <Globe size={20} className="text-neon-blue" />
            <span className="font-medium">{t('profile.language')}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  i18n.language === lang.code
                    ? 'bg-neon-green/10 text-neon-green border border-neon-green/30'
                    : 'bg-dark-700 text-white/50 border border-transparent hover:border-dark-500'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reminder Time */}
        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-neon-orange" />
            <span className="font-medium">{t('profile.reminderTime')}</span>
          </div>
          <input
            type="time"
            value={user.reminderTime}
            onChange={handleReminderChange}
            className="bg-dark-700 border border-dark-500 rounded-lg px-3 py-1 text-sm"
            disabled={!notifSupported}
          />
        </div>

        {/* Dark/Light Mode */}
        <button
          onClick={() => themeDispatch({ type: 'TOGGLE_THEME' })}
          className="glass-card p-4 flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-3">
            {theme.isDark ? <Moon size={20} className="text-neon-purple" /> : <Sun size={20} className="text-neon-orange" />}
            <span className="font-medium">{theme.isDark ? t('profile.darkMode') : t('profile.lightMode')}</span>
          </div>
          <div className={`w-12 h-6 rounded-full p-1 transition-colors ${theme.isDark ? 'bg-neon-purple' : 'bg-neon-orange'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${theme.isDark ? 'translate-x-6' : 'translate-x-0'}`} />
          </div>
        </button>

        {/* Dictionary Link */}
        <button
          onClick={() => navigate('/dictionary')}
          className="glass-card p-4 flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-3">
            <BookOpen size={20} className="text-neon-teal" />
            <span className="font-medium">{t('dictionary.title')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-sm">{user.wordsLearned.length}</span>
            <ChevronRight size={16} className="text-white/30" />
          </div>
        </button>

        {/* Reset Challenge */}
        <button
          onClick={() => setShowResetModal(true)}
          className="glass-card p-4 flex items-center gap-3 w-full text-neon-red/70 hover:text-neon-red transition-colors"
        >
          <RotateCcw size={20} />
          <span className="font-medium">{t('profile.resetChallenge')}</span>
        </button>
      </motion.div>

      {/* Reset Confirmation Modal */}
      <Modal isOpen={showResetModal} onClose={() => setShowResetModal(false)} title={t('profile.resetChallenge')}>
        <p className="text-white/60 mb-6">{t('profile.resetConfirm')}</p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setShowResetModal(false)} className="flex-1">
            {t('common.cancel')}
          </Button>
          <Button variant="danger" onClick={handleReset} className="flex-1">
            {t('common.confirm')}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
