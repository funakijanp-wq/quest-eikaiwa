import { Quest } from '@/types'

export const quests: Quest[] = [
  {
    id: 'q1',
    title: '今日のフレーズを10回声に出す',
    sub: '声に出すことで記憶が定着します',
    time: '11:15〜 ランチ休憩',
    xp: 50,
  },
  {
    id: 'q2',
    title: 'フレーズを使ったシチュエーションを1つ想像する',
    sub: '実際のシーンをイメージするだけでOK',
    time: '14:30〜 午後休憩',
    xp: 30,
  },
  {
    id: 'q3',
    title: '学んだフレーズをメモに書いて写真を撮る',
    sub: '手で書くと記憶が強化されます',
    time: '21:30〜 夜の時間',
    xp: 40,
  },
]
