'use client'

import { Achievement, GameState } from '@/types'

interface Props {
  achievements: Achievement[]
  state: GameState
}

export default function AchievementsTab({ achievements, state }: Props) {
  const unlockedCount = achievements.filter(a => a.unlocked).length

  return (
    <div className="flex flex-col gap-4 animate-fade-up">

      {/* 統計グリッド */}
      <div
        className="p-4 rounded-[16px]"
        style={{ background: 'var(--card)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="section-title">📊 統計</div>
        <div className="grid grid-cols-2 gap-3">
          <StatBox value={state.streak}          label="連続学習日数" color="var(--gold)"   />
          <StatBox value={state.totalPhrases}    label="習得フレーズ" color="var(--blue)"   />
          <StatBox value={state.totalMinutes}    label="累計学習分数" color="var(--green)"  />
          <StatBox value={state.totalQuestsDone} label="完了クエスト" color="var(--purple)" />
        </div>
      </div>

      {/* 実績グリッド */}
      <div>
        <div className="section-title">
          🏆 実績 · {unlockedCount}/{achievements.length} 解除済み
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))' }}>
          {achievements.map((a, i) => (
            <div key={i} className={`achieve-card ${a.unlocked ? 'unlocked' : ''}`} title={a.desc}>
              <div
                className="text-[28px] mb-2"
                style={{ filter: a.unlocked ? 'none' : 'grayscale(1) opacity(0.35)' }}
              >
                {a.icon}
              </div>
              <div
                className="text-[10px] leading-tight"
                style={{
                  fontFamily: "'Noto Sans JP', sans-serif",
                  color: a.unlocked ? 'var(--gold)' : 'var(--text3)',
                }}
              >
                {a.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatBox({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div
      className="text-center p-3 rounded-[14px]"
      style={{ background: 'var(--card2)', border: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div
        className="text-[26px] font-bold"
        style={{ fontFamily: "'DotGothic16', sans-serif", color }}
      >
        {value}
      </div>
      <div className="text-[11px] mt-1" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}>
        {label}
      </div>
    </div>
  )
}
