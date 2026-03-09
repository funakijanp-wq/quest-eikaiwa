'use client'

import { useEffect, useRef, useState } from 'react'
import { GameState } from '@/types'

interface Props {
  open: boolean
  state: GameState
  onClose: () => void
  onSave: (name: string, goal: string, slots: string[]) => void
}

export default function SettingsModal({ open, state, onClose, onSave }: Props) {
  const [name, setName] = useState(state.playerName)
  const [goal, setGoal] = useState(state.playerGoal)
  const [slots, setSlots] = useState([...state.slots])
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setName(state.playerName)
      setGoal(state.playerGoal)
      setSlots([...state.slots])
    }
  }, [open, state])

  const handleSave = () => {
    onSave(name || '冒険者', goal || '日常会話をマスターする', slots)
    onClose()
  }

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)' }}
      onClick={e => { if (e.target === overlayRef.current) onClose() }}
    >
      <div
        className="w-full max-w-[400px] max-h-[90vh] overflow-y-auto p-6"
        style={{
          background: 'var(--card)',
          borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          animation: 'scaleIn 0.25s ease',
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <h3
            style={{
              fontFamily: "'DotGothic16', 'Noto Sans JP', sans-serif",
              fontSize: '14px',
              color: 'var(--gold)',
            }}
          >
            ⚙ 設定
          </h3>
          <button
            onClick={onClose}
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: '20px',
              color: 'var(--text3)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        <Field label="冒険者の名前">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="あなたの名前"
            className="app-input"
          />
        </Field>

        <Field label="目標（例：旅行で使いたい）">
          <input
            value={goal}
            onChange={e => setGoal(e.target.value)}
            placeholder="英会話の目的"
            className="app-input"
          />
        </Field>

        <div className="h-px my-4" style={{ background: 'rgba(255,255,255,0.06)' }} />

        <div
          style={{
            fontFamily: "'DotGothic16', 'Noto Sans JP', sans-serif",
            fontSize: '11px',
            color: 'var(--text3)',
            letterSpacing: '1px',
            marginBottom: '12px',
          }}
        >
          休憩スロット
        </div>

        {(['スロット1', 'スロット2', 'スロット3', 'スロット4（任意）'] as const).map((label, i) => (
          <Field key={i} label={label}>
            <input
              value={slots[i] ?? ''}
              onChange={e => {
                const next = [...slots]
                next[i] = e.target.value
                setSlots(next)
              }}
              placeholder={`例: ${['11:15〜13:00', '14:30〜15:15', '16:45〜17:30', '21:30以降'][i]}`}
              className="app-input"
            />
          </Field>
        ))}

        <div className="flex gap-3 mt-5">
          <button
            onClick={handleSave}
            style={{
              flex: 1,
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: '14px',
              fontWeight: 700,
              padding: '13px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #FFD700, #FFA500)',
              color: '#1a1000',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(255,215,0,0.25)',
            }}
          >
            保存する
          </button>
          <button
            onClick={onClose}
            className="btn-ghost"
            style={{ flex: 1, fontSize: '14px' }}
          >
            キャンセル
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <label
        style={{
          display: 'block',
          fontFamily: "'Noto Sans JP', sans-serif",
          fontSize: '11px',
          color: 'var(--text3)',
          marginBottom: '6px',
        }}
      >
        {label}
      </label>
      {children}
    </div>
  )
}
