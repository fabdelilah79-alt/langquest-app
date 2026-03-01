import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { useChallenge } from '../../context/ChallengeContext'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'
import { Flame, Trophy, Calendar, TrendingUp, TrendingDown } from 'lucide-react'
import ProgressBar from '../common/ProgressBar'
import ShareCard from './ShareCard'

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function StatsPage() {
  const { t } = useTranslation()
  const { state: user } = useUser()
  const { state: challenge } = useChallenge()

  const completedCount = challenge.completedDays.length
  const totalDays = challenge.challengeDays
  const completionRate = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0

  // Calculate streak
  const streak = calculateStreak(challenge.completedDays, challenge.startDate)
  const bestStreak = calculateBestStreak(challenge.completedDays)

  // Weekly chart data (current + previous week)
  const weeklyData = getWeeklyData(challenge, user.dailyMinutes)
  const weekComparison = getWeekComparison(challenge)

  // Skill radar data
  const skillData = getSkillData(challenge)

  // Heatmap data
  const heatmapData = getHeatmapData(challenge)

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6">{t('stats.title')}</h1>

      {/* Overview Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-lg font-bold mb-3">{t('stats.overview')}</h2>
        <div className="glass-card p-4 space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/50 flex items-center gap-2">
                <Calendar size={16} /> {t('stats.completedDays')}
              </span>
              <span className="font-bold">{completedCount}/{totalDays}</span>
            </div>
            <ProgressBar value={completionRate} animated />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-dark-700/50 rounded-xl p-3 text-center">
              <Flame size={20} className="text-orange-400 mx-auto mb-1" />
              <div className="text-xs text-white/40">{t('stats.currentStreak')}</div>
              <div className="font-bold text-lg">{streak}</div>
            </div>
            <div className="bg-dark-700/50 rounded-xl p-3 text-center">
              <Trophy size={20} className="text-neon-orange mx-auto mb-1" />
              <div className="text-xs text-white/40">{t('stats.bestStreak')}</div>
              <div className="font-bold text-lg">{bestStreak}</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Weekly Bar Chart with Week-over-Week */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <h2 className="text-lg font-bold mb-3">{t('stats.weeklyActivity')}</h2>
        <div className="glass-card p-4">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} barCategoryGap="15%">
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip
                contentStyle={{ background: '#1a2332', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="prevWeek" fill="#374151" radius={[4, 4, 0, 0]} name={t('stats.lastWeek')} />
              <Bar dataKey="actual" fill="#10b981" radius={[4, 4, 0, 0]} name={t('stats.thisWeek')} />
              <Bar dataKey="target" fill="#3b82f6" fillOpacity={0.3} radius={[4, 4, 0, 0]} name={t('stats.target')} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2 text-xs flex-wrap">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-dark-500" /> {t('stats.lastWeek')}</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-neon-green" /> {t('stats.thisWeek')}</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-neon-blue/30" /> {t('stats.target')}</span>
          </div>

          {/* Week-over-Week Comparison */}
          {weekComparison.hasData && (
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-sm">
              {weekComparison.change >= 0 ? (
                <TrendingUp size={16} className="text-neon-green" />
              ) : (
                <TrendingDown size={16} className="text-neon-red" />
              )}
              <span className={weekComparison.change >= 0 ? 'text-neon-green' : 'text-neon-red'}>
                {weekComparison.change >= 0 ? '+' : ''}{weekComparison.change}%
              </span>
              <span className="text-white/40">{t('stats.vsLastWeek')}</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h2 className="text-lg font-bold mb-3">{t('stats.heatmap')}</h2>
        <div className="glass-card p-4">
          <div className="grid grid-cols-7 gap-1">
            {heatmapData.map((day, i) => (
              <div
                key={i}
                className={`aspect-square rounded-sm transition-colors ${
                  day.level === 0 ? 'bg-dark-600' :
                  day.level === 1 ? 'bg-neon-green/20' :
                  day.level === 2 ? 'bg-neon-green/40' :
                  day.level === 3 ? 'bg-neon-green/60' : 'bg-neon-green'
                }`}
                title={`Day ${day.day}: ${day.minutes}min`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Skill Radar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h2 className="text-lg font-bold mb-3">{t('stats.skillProgress')}</h2>
        <div className="glass-card p-4">
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={skillData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <Radar dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Share Card */}
      <ShareCard />
    </div>
  )
}

function calculateStreak(completedDays, startDate) {
  if (!completedDays.length || !startDate) return 0
  const sorted = [...completedDays].sort((a, b) => b - a)
  let streak = 0
  const maxDay = sorted[0]
  for (let d = maxDay; d >= 1; d--) {
    if (sorted.includes(d)) streak++
    else break
  }
  return streak
}

function calculateBestStreak(completedDays) {
  if (!completedDays.length) return 0
  const sorted = [...completedDays].sort((a, b) => a - b)
  let best = 1, current = 1
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1] + 1) {
      current++
      best = Math.max(best, current)
    } else {
      current = 1
    }
  }
  return best
}

function getWeeklyData(challenge, dailyMinutes) {
  const progress = challenge.dailyProgress || {}
  return DAYS_OF_WEEK.map((day, i) => {
    const dayNum = challenge.currentDay - (6 - i)
    const prevDayNum = dayNum - 7
    const data = progress[dayNum]
    const prevData = progress[prevDayNum]
    return {
      day,
      target: dailyMinutes,
      actual: data?.timeSpent || 0,
      prevWeek: prevData?.timeSpent || 0,
    }
  })
}

function getWeekComparison(challenge) {
  const progress = challenge.dailyProgress || {}
  const currentDay = challenge.currentDay

  let thisWeekTotal = 0
  let lastWeekTotal = 0

  for (let i = 0; i < 7; i++) {
    const dayNum = currentDay - i
    const prevDayNum = dayNum - 7
    thisWeekTotal += progress[dayNum]?.timeSpent || 0
    lastWeekTotal += progress[prevDayNum]?.timeSpent || 0
  }

  if (lastWeekTotal === 0) return { hasData: false, change: 0 }

  const change = Math.round(((thisWeekTotal - lastWeekTotal) / lastWeekTotal) * 100)
  return { hasData: true, change }
}

function getSkillData(challenge) {
  const skillCounts = { speaking: 0, reading: 0, writing: 0, listening: 0, grammar: 0, vocabulary: 0 }
  const plan = challenge.plan || []
  const completed = challenge.completedDays || []

  completed.forEach(d => {
    const dayPlan = plan[d - 1]
    if (dayPlan && skillCounts.hasOwnProperty(dayPlan.type)) {
      skillCounts[dayPlan.type]++
    }
  })

  const max = Math.max(...Object.values(skillCounts), 1)
  return Object.entries(skillCounts).map(([skill, count]) => ({
    skill: skill.charAt(0).toUpperCase() + skill.slice(1),
    value: Math.round((count / max) * 100),
  }))
}

function getHeatmapData(challenge) {
  const totalDays = challenge.challengeDays || 30
  const progress = challenge.dailyProgress || {}
  const data = []

  for (let d = 1; d <= totalDays; d++) {
    const dayProgress = progress[d]
    const minutes = dayProgress?.timeSpent || 0
    const level = minutes === 0 ? 0 : minutes < 10 ? 1 : minutes < 20 ? 2 : minutes < 30 ? 3 : 4
    data.push({ day: d, minutes, level })
  }

  return data
}
