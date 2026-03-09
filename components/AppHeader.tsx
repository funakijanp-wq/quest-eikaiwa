'use client'

import { useState, useCallback } from 'react'
import { GameState } from '@/types'

interface Props {
  state: GameState
  onSettingsOpen: () => void
}

function getStreakBubble(streak: number): { text: string; color: string } {
  if (streak <= 1)  return { text: '🔥 1日目！冒険開始！',        color: '#ff7a00' }
  if (streak === 3) return { text: '✨ 3日連続！順調です！',        color: '#FFD700' }
  if (streak === 7) return { text: '💫 7日連続！伝説の始まり！',   color: '#c084fc' }
  if (streak >= 30) return { text: '🌈 30日達成！レジェンド！',    color: '#4ade80' }
  return { text: `🔥 ${streak}日連続！すごい！`, color: '#ff7a00' }
}

export default function AppHeader({ state, onSettingsOpen }: Props) {
  const [showBubble, setShowBubble] = useState(false)

  const xpForNext = state.level * 500
  const xpPct     = Math.min(100, Math.round((state.xp / xpForNext) * 100))
  const name      = state.playerName || '冒険者'
  const bubble    = getStreakBubble(state.streak)

  const handleStreakTap = useCallback(() => {
    setShowBubble(true)
    setTimeout(() => setShowBubble(false), 2500)
  }, [])

  // マイルストーン時はストリークピルに特別スタイル
  const isMilestone = state.streak === 3 || state.streak === 7 || state.streak >= 30
  const milestoneGlow = isMilestone
    ? `0 0 12px ${bubble.color}66, 0 0 4px ${bubble.color}44`
    : undefined

  return (
    <header className="app-header">
      <div className="header-inner">

        {/* アバター（タップで設定） */}
        <button
          onClick={onSettingsOpen}
          className="w-9 h-9 rounded-full flex items-center justify-center text-[20px] flex-shrink-0"
          style={{
            background: 'rgba(255,215,0,0.15)',
            border: '1.5px solid rgba(255,215,0,0.35)',
            cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
          }}
          aria-label="設定を開く"
        >
          🐻‍❄️
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="text-[15px] font-bold truncate"
              style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text)' }}
            >
              {name}
            </span>
            <span className="badge-level flex-shrink-0">LV.{state.level}</span>
          </div>
          <div
            className="text-[11px] truncate mt-[1px]"
            style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}
          >
            {state.playerGoal || '目標を設定しよう'}
          </div>
        </div>

        {/* ストリーク（タップで吹き出し） */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <button
            onClick={handleStreakTap}
            className="flex items-center gap-1 px-3 py-1 rounded-full"
            style={{
              background: 'rgba(255,107,0,0.12)',
              border: `1px solid ${isMilestone ? bubble.color + '66' : 'rgba(255,107,0,0.2)'}`,
              boxShadow: milestoneGlow,
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
            aria-label="ストリーク詳細"
          >
            <span className="animate-fire text-[16px]">🔥</span>
            {state.streak === 0 ? (
              <span
                className="text-[10px] font-bold"
                style={{ fontFamily: "'DotGothic16', sans-serif", color: '#ff7a00' }}
              >
                スタート！
              </span>
            ) : (
              <>
                <span
                  className="text-[14px] font-bold"
                  style={{ fontFamily: "'DotGothic16', sans-serif", color: bubble.color }}
                >
                  {state.streak}
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text3)' }}>日</span>
              </>
            )}
          </button>

          {/* 吹き出し */}
          {showBubble && (
            <div
              className="streak-bubble"
              style={{
                border: `1.5px solid ${bubble.color}`,
                color: bubble.color,
              }}
            >
              {bubble.text}
            </div>
          )}
        </div>

      </div>

      {/* EXPバー */}
      <div className="exp-bar-wrap">
        <div className="exp-bar-fill" style={{ width: `${xpPct}%` }} />
      </div>

      <div className="h-2" />
    </header>
  )
}
