import { Routes, Route, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { UserProvider, useUser } from './context/UserContext'
import { ChallengeProvider, useChallenge } from './context/ChallengeContext'
import { ThemeProvider } from './context/ThemeContext'
import AppShell from './components/layout/AppShell'
import Onboarding from './components/onboarding/Onboarding'
import ChallengeSelect from './components/challenge/ChallengeSelect'
import Dashboard from './components/dashboard/Dashboard'
import LessonRunner from './components/lesson/LessonRunner'
import PlanCalendar from './components/plan/PlanCalendar'
import StatsPage from './components/stats/StatsPage'
import AchievementGrid from './components/stats/AchievementGrid'
import ProfilePage from './components/profile/ProfilePage'
import Dictionary from './components/profile/Dictionary'

function AppRoutes() {
  const { state: user } = useUser()
  const { state: challenge } = useChallenge()

  if (!user.onboardingComplete) {
    return (
      <Routes>
        <Route path="*" element={<Onboarding />} />
      </Routes>
    )
  }

  if (!challenge.isActive) {
    return (
      <Routes>
        <Route path="/challenge" element={<ChallengeSelect />} />
        <Route path="*" element={<Navigate to="/challenge" replace />} />
      </Routes>
    )
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lesson/:dayId" element={<LessonRunner />} />
        <Route path="/plan" element={<PlanCalendar />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/achievements" element={<AchievementGrid />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/dictionary" element={<Dictionary />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppShell>
  )
}

function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('dir', dir)
    document.documentElement.setAttribute('lang', i18n.language)
  }, [i18n.language])

  return (
    <ThemeProvider>
      <UserProvider>
        <ChallengeProvider>
          <div className="min-h-screen bg-dark-900">
            <AppRoutes />
          </div>
        </ChallengeProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

export default App
