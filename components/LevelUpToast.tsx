'use client'

interface Props {
  show: boolean
  level: number
}

export default function LevelUpToast({ show, level }: Props) {
  return (
    <div
      className={`fixed top-5 left-1/2 z-[200] px-6 py-3 whitespace-nowrap transition-all duration-300 ${
        show
          ? 'opacity-100 -translate-x-1/2 translate-y-0'
          : 'opacity-0 -translate-x-1/2 -translate-y-20 pointer-events-none'
      }`}
      style={{
        fontFamily: "'DotGothic16', 'Noto Sans JP', sans-serif",
        fontSize: '14px',
        background: 'linear-gradient(135deg, #FFD700, #FFA500)',
        color: '#1a1000',
        fontWeight: 700,
        borderRadius: '12px',
        boxShadow: '0 4px 24px rgba(255,215,0,0.45)',
      }}
    >
      ⭐ LEVEL {level} UP!
    </div>
  )
}
