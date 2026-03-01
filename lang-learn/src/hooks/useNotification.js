import { useCallback, useEffect, useRef } from 'react'

const PERMISSION_KEY = 'langquest_notification_permission'

export default function useNotification() {
  const timerRef = useRef(null)

  const isSupported = typeof window !== 'undefined' && 'Notification' in window

  const requestPermission = useCallback(async () => {
    if (!isSupported) return false
    if (Notification.permission === 'granted') return true
    if (Notification.permission === 'denied') return false
    const result = await Notification.requestPermission()
    localStorage.setItem(PERMISSION_KEY, result)
    return result === 'granted'
  }, [isSupported])

  const sendNotification = useCallback((title, options = {}) => {
    if (!isSupported || Notification.permission !== 'granted') return
    return new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      ...options,
    })
  }, [isSupported])

  const sendStreakWarning = useCallback((streakCount) => {
    sendNotification('LangQuest - Streak Warning!', {
      body: `Don't lose your ${streakCount}-day streak! Complete today's lesson now.`,
      tag: 'streak-warning',
    })
  }, [sendNotification])

  const sendCongrats = useCallback((message) => {
    sendNotification('LangQuest - Congratulations!', {
      body: message,
      tag: 'congrats',
    })
  }, [sendNotification])

  const scheduleReminder = useCallback((timeString) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (!timeString || !isSupported) return

    const scheduleNext = () => {
      const now = new Date()
      const [hours, minutes] = timeString.split(':').map(Number)
      const target = new Date()
      target.setHours(hours, minutes, 0, 0)

      if (target <= now) {
        target.setDate(target.getDate() + 1)
      }

      const delay = target.getTime() - now.getTime()

      timerRef.current = setTimeout(() => {
        sendNotification('LangQuest - Time to Learn!', {
          body: "Your daily lesson is waiting. Let's keep the momentum going!",
          tag: 'daily-reminder',
        })
        scheduleNext()
      }, delay)
    }

    scheduleNext()
  }, [isSupported, sendNotification])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return {
    isSupported,
    permission: isSupported ? Notification.permission : 'denied',
    requestPermission,
    scheduleReminder,
    sendStreakWarning,
    sendCongrats,
    sendNotification,
  }
}
