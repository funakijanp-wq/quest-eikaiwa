import { ScheduleItem } from '@/types'

export const DEFAULT_SCHEDULE: ScheduleItem[] = [
  { time: '11:15〜11:25', name: '🔥 ウォームアップ',        desc: '今日のフレーズを確認・声に出して練習（10分）',  icon: '🌅' },
  { time: '14:30〜14:40', name: '💬 シチュエーション練習',  desc: '使える場面を想像し、例文を3つ作る（10分）',    icon: '🎯' },
  { time: '16:45〜16:55', name: '📝 復習＋メモ',            desc: '今日のフレーズを書いて記憶を定着（10分）',     icon: '📖' },
  { time: '21:30〜',      name: '🏆 デイリーレビュー',      desc: 'クエスト確認・明日の準備・XP獲得（5〜10分）', icon: '⭐' },
]

export const UPWORK_MISSIONS = [
  {
    icon: '✍️',
    title: 'プロフィール英文チェック',
    desc: '今日覚えたフレーズを使ってUpworkプロフィールを1文改善しよう',
  },
  {
    icon: '💌',
    title: '英語でプロポーザル練習',
    desc: '"I\'d like to…"を使って簡単な提案文を書いてみよう（実際に送らなくてもOK）',
  },
  {
    icon: '🌐',
    title: '英語クライアントに1言返信',
    desc: 'シンプルな返信1文を英語で書く練習。まずは"Thank you for your message."から',
  },
]
