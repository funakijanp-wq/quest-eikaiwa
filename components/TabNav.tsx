'use client'

// 'home' を追加、'schedule' を廃止
export type Tab = 'home' | 'quests' | 'phrases' | 'achieve'

const TABS: { id: Tab; label: string }[] = [
  { id: 'home',   label: '🏠 ホーム' },
  { id: 'quests', label: '⚔ クエスト' },
  { id: 'phrases', label: '📖 語録' },
  { id: 'achieve', label: '🏆 実績' },
]

interface Props {
  active: Tab
  onChange: (tab: Tab) => void
}

export default function TabNav({ active, onChange }: Props) {
  return (
    <div
      className="flex mb-5 border-2"
      style={{ borderColor: 'var(--border)', boxShadow: '0 0 0 2px #000010' }}
    >
      {TABS.map(t => (
        <button
          key={t.id}
          className={`tab-btn ${active === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
