import { Achievement } from '@/types'

export const ACHIEVEMENTS: Achievement[] = [
  { icon: '🌱', name: '初めの一歩',   desc: 'アプリを初めて起動した',          unlocked: true  },
  { icon: '🔥', name: '3日連続',      desc: '3日連続でログインした',            unlocked: false },
  { icon: '💬', name: '10フレーズ',   desc: '10個のフレーズを習得した',        unlocked: false },
  { icon: '⚔️', name: '7クエスト',    desc: '合計7つのクエストを完了した',     unlocked: false },
  { icon: '🌟', name: '7日連続',      desc: '7日間連続で学習した',             unlocked: false },
  { icon: '📚', name: '50フレーズ',   desc: '50個のフレーズを習得した',        unlocked: false },
  { icon: '💰', name: '英語で稼ぐ',   desc: 'Upworkミッションを達成した',      unlocked: false },
  { icon: '🏆', name: 'レベル10',     desc: 'レベル10に到達した',              unlocked: false },
  { icon: '🌍', name: '30日完走',     desc: '30日間学習を継続した',            unlocked: false },
  { icon: '⭐', name: '全クエスト',    desc: '1日のクエストを全て完了した',     unlocked: false },
  { icon: '🎯', name: '毎日フレーズ', desc: '10日間フレーズを練習した',        unlocked: false },
  { icon: '🎤', name: '100回練習',    desc: '音声練習を100回行った',           unlocked: false },
]

export function checkAchievements(
  prev: Achievement[],
  params: {
    streak: number
    totalPhrases: number
    totalQuestsDone: number
    level: number
    completedQuestsToday: number
  }
): Achievement[] {
  const { streak, totalPhrases, totalQuestsDone, level, completedQuestsToday } = params

  return prev.map((a) => {
    if (a.unlocked) return a
    let unlocked = false
    if (a.name === '3日連続'    && streak >= 3)            unlocked = true
    if (a.name === '10フレーズ' && totalPhrases >= 10)     unlocked = true
    if (a.name === '7クエスト'  && totalQuestsDone >= 7)   unlocked = true
    if (a.name === '7日連続'    && streak >= 7)            unlocked = true
    if (a.name === '50フレーズ' && totalPhrases >= 50)     unlocked = true
    if (a.name === 'レベル10'   && level >= 10)            unlocked = true
    if (a.name === '30日完走'   && streak >= 30)           unlocked = true
    if (a.name === '全クエスト' && completedQuestsToday >= 3) unlocked = true
    return unlocked ? { ...a, unlocked: true } : a
  })
}
