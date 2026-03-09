'use client'

export type Tab = 'home' | 'quests' | 'phrases' | 'achieve'

const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: 'home',    icon: '🏠', label: 'ホーム' },
  { id: 'quests',  icon: '⚔️', label: 'クエスト' },
  { id: 'phrases', icon: '📖', label: '語録' },
  { id: 'achieve', icon: '🏆', label: '実績' },
]

interface Props {
  active: Tab
  onChange: (tab: Tab) => void
}

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="bottom-nav">
      {TABS.map(t => (
        <button
          key={t.id}
          className={`bottom-nav-item ${active === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          <span className="nav-icon">{t.icon}</span>
          <span style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
