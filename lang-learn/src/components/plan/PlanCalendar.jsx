import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useChallenge } from '../../context/ChallengeContext'
import Card from '../common/Card'
import { ChevronLeft, ChevronRight, Clock, Zap } from 'lucide-react'

const TYPE_COLORS = {
  speaking: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  reading: { bg: 'bg-blue-500/15', text: 'text-blue-400', border: 'border-blue-500/30' },
  writing: { bg: 'bg-purple-500/15', text: 'text-purple-400', border: 'border-purple-500/30' },
  listening: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30' },
  grammar: { bg: 'bg-pink-500/15', text: 'text-pink-400', border: 'border-pink-500/30' },
  vocabulary: { bg: 'bg-cyan-500/15', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  review: { bg: 'bg-gray-500/15', text: 'text-gray-400', border: 'border-gray-500/30' },
}

const TYPE_ICONS = {
  speaking: '🗣️',
  reading: '📖',
  writing: '✍️',
  listening: '👂',
  grammar: '📐',
  vocabulary: '🧠',
  review: '🔄',
}

export default function PlanCalendar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { state: challenge } = useChallenge()
  const [currentWeek, setCurrentWeek] = useState(0)
  const plan = challenge.plan || []
  const totalWeeks = Math.ceil(plan.length / 7)

  const weekStart = currentWeek * 7
  const weekDays = plan.slice(weekStart, weekStart + 7)

  const todayRef = useRef(null)

  useEffect(() => {
    const weekOfCurrentDay = Math.floor((challenge.currentDay - 1) / 7)
    setCurrentWeek(weekOfCurrentDay)
  }, [challenge.currentDay])

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">{t('plan.title')}</h1>

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentWeek(w => Math.max(0, w - 1))}
          disabled={currentWeek === 0}
          className="p-2 rounded-lg bg-dark-700 disabled:opacity-30 hover:bg-dark-600 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="font-bold text-lg">
          {t('plan.week', { number: currentWeek + 1 })}
        </span>
        <button
          onClick={() => setCurrentWeek(w => Math.min(totalWeeks - 1, w + 1))}
          disabled={currentWeek >= totalWeeks - 1}
          className="p-2 rounded-lg bg-dark-700 disabled:opacity-30 hover:bg-dark-600 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Day Cards */}
      <div className="space-y-3">
        {weekDays.map((day, i) => {
          const dayNum = weekStart + i + 1
          const isToday = dayNum === challenge.currentDay
          const isCompleted = challenge.completedDays.includes(dayNum)
          const isFuture = dayNum > challenge.currentDay
          const colors = TYPE_COLORS[day.type] || TYPE_COLORS.review

          return (
            <motion.div
              key={dayNum}
              ref={isToday ? todayRef : null}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <button
                onClick={() => !isFuture && navigate(`/lesson/${dayNum}`)}
                disabled={isFuture}
                className={`w-full text-start rounded-2xl border p-4 transition-all duration-300 ${
                  isToday
                    ? `${colors.bg} ${colors.border} neon-border-green`
                    : isCompleted
                    ? 'bg-dark-700/50 border-neon-green/20'
                    : isFuture
                    ? 'bg-dark-800/50 border-dark-600 opacity-50'
                    : `${colors.bg} ${colors.border}`
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    isCompleted ? 'bg-neon-green/20' : colors.bg
                  }`}>
                    {isCompleted ? '✓' : TYPE_ICONS[day.type]}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white/40 text-xs font-mono">D{dayNum}</span>
                      {isToday && (
                        <span className="px-2 py-0.5 rounded-full bg-neon-green/20 text-neon-green text-xs font-bold">
                          {t('plan.today')}
                        </span>
                      )}
                    </div>
                    <h3 className={`font-bold text-sm truncate ${isFuture ? 'text-white/40' : ''}`}>
                      {day.type === 'review' ? t('plan.restDay') : day.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                      {t(`plan.types.${day.type}`)}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-white/40">
                      <span className="flex items-center gap-1"><Clock size={10} />{day.duration}m</span>
                      <span className="flex items-center gap-1"><Zap size={10} />{day.xp}xp</span>
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
