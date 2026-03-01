import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUser } from '../../context/UserContext'
import { vocabularyItems } from '../../data/lessonContent'
import { ChevronLeft, Search } from 'lucide-react'

const TABS = ['all', 'new', 'learning', 'mastered']

export default function Dictionary() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { state: user } = useUser()
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const learnedWords = useMemo(() => {
    const wordSet = new Set(user.wordsLearned)
    return vocabularyItems.filter(item => wordSet.has(item.word))
  }, [user.wordsLearned])

  const filteredWords = useMemo(() => {
    let words = learnedWords
    if (search) {
      const q = search.toLowerCase()
      words = words.filter(w =>
        w.word.toLowerCase().includes(q) ||
        w.translation.toLowerCase().includes(q)
      )
    }
    if (activeTab === 'new') {
      words = words.filter(w => !w.mastered && !w.learning)
    } else if (activeTab === 'learning') {
      words = words.filter(w => w.learning)
    } else if (activeTab === 'mastered') {
      words = words.filter(w => w.mastered)
    }
    return words
  }, [learnedWords, search, activeTab])

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">{t('dictionary.title')}</h1>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={t('dictionary.search')}
          className="w-full bg-dark-700 border border-dark-500 rounded-xl ps-10 pe-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green transition-colors"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab
                ? 'bg-neon-green/10 text-neon-green border border-neon-green/30'
                : 'bg-dark-700 text-white/50 border border-transparent'
            }`}
          >
            {t(`dictionary.${tab}`)}
          </button>
        ))}
      </div>

      {/* Word List */}
      {filteredWords.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-white/40">{t('dictionary.empty')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredWords.map((word, i) => (
            <motion.div
              key={word.word}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="glass-card p-4 flex items-center justify-between"
            >
              <div>
                <h3 className="font-bold">{word.word}</h3>
                <p className="text-white/40 text-sm">{word.translation}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                word.mastered ? 'bg-neon-green/10 text-neon-green' :
                word.learning ? 'bg-neon-blue/10 text-neon-blue' :
                'bg-dark-600 text-white/40'
              }`}>
                {word.mastered ? t('dictionary.mastered') :
                 word.learning ? t('dictionary.learning') :
                 t('dictionary.new')}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
