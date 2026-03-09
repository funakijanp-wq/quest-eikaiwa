'use client'

import { GameState } from '@/types'

const DF = "'DotGothic16', 'Noto Sans JP', sans-serif"
const SEGMENTS = 16

function PixelBar({ pct, type }: { pct: number; type: 'xp' | 'streak' | 'phrase' }) {
  const filled = Math.round((pct / 100) * SEGMENTS)
  const colorMap = { xp: 'filled-xp', streak: 'filled-streak', phrase: 'filled-phrase' }
  return (
    <div className="stat-bar">
      {Array.from({ length: SEGMENTS }, (_, i) => (
        <div key={i} className={`stat-segment ${i < filled ? colorMap[type] : 'empty'}`} />
      ))}
    </div>
  )
}

interface Props { state: GameState }

export default function CharacterCard({ state }: Props) {
  const xpForNext = state.level * 500
  const xpPct     = Math.min(100, Math.round((state.xp / xpForNext) * 100))
  const streakPct = Math.min(100, state.streak * 3.3)
  const phrasePct = Math.min(100, Math.round((state.totalPhrases / 100) * 100))
  const name      = state.playerName || '冒険者'

  return (
    <div className="rpg-card mb-5">
      {/* ── 上段 ── */}
      <div className="flex items-center gap-4 mb-4">

        {/* アバター */}
        <div
          className="w-[56px] h-[56px] flex items-center justify-center text-[28px] flex-shrink-0 border-2"
          style={{ background: 'var(--panel2)', borderColor: 'var(--gold)' }}
        >
          🐻‍❄️
        </div>

        {/* 名前・クラス・目標 */}
        <div className="flex-1 min-w-0">
          <div
            className="text-[17px] font-bold truncate"
            style={{ fontFamily: DF, color: 'var(--gold)' }}
          >
            {name}
          </div>
          <div
            className="text-[10px] mt-[2px]"
            style={{ fontFamily: DF, color: 'var(--blue2)', letterSpacing: '1px' }}
          >
            ★ NOVICE ADVENTURER ★
          </div>
          <div
            className="text-[11px] mt-1 truncate"
            style={{ fontFamily: DF, color: 'var(--text2)' }}
          >
            {state.playerGoal || '目標を設定しよう'}
          </div>
        </div>

        {/* レベルバッジ */}
        <div
          className="flex-shrink-0 flex flex-col items-center justify-center w-[52px] h-[52px] border-2"
          style={{ background: 'var(--panel2)', borderColor: 'var(--gold)' }}
        >
          <div className="text-[9px]" style={{ fontFamily: DF, color: 'var(--text2)' }}>LV.</div>
          <div
            className="text-[22px] font-bold leading-none"
            style={{ fontFamily: DF, color: 'var(--gold)' }}
          >
            {state.level}
          </div>
        </div>
      </div>

      {/* ── ステータスバー ── */}
      <div className="flex flex-col gap-3">
        <StatRow label="EXP" color="var(--gold)"  value={`${state.xp}/${xpForNext}`}>
          <PixelBar pct={xpPct} type="xp" />
        </StatRow>
        <StatRow label="🔥" color="var(--green)" value={<><span className="animate-fire">🔥</span>{state.streak}日</>}>
          <PixelBar pct={streakPct} type="streak" />
        </StatRow>
        <StatRow label="💬" color="var(--blue2)" value={`${state.totalPhrases}語`}>
          <PixelBar pct={phrasePct} type="phrase" />
        </StatRow>
      </div>
    </div>
  )
}

function StatRow({
  label, color, value, children,
}: {
  label: React.ReactNode
  color: string
  value: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] w-7 text-center flex-shrink-0" style={{ color, fontFamily: DF }}>
        {label}
      </span>
      {children}
      <span className="text-[11px] w-[78px] text-right flex-shrink-0" style={{ color: 'var(--text2)', fontFamily: DF }}>
        {value}
      </span>
    </div>
  )
}
