'use client'

import { useState } from 'react'

interface Props {
  onSave: (name: string, goal: string) => void
}

export default function SetupModal({ onSave }: Props) {
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')

  const canSubmit = name.trim().length > 0

  return (
    <div className="setup-overlay">
      <div className="setup-modal">

        {/* タイトル */}
        <div className="text-center mb-6">
          <div className="text-[48px] mb-3" style={{ animation: 'starPop 0.5s ease' }}>🐻‍❄️</div>
          <h2
            className="text-[20px] font-bold mb-1"
            style={{ fontFamily: "'DotGothic16', sans-serif", color: 'var(--gold)' }}
          >
            ようこそ！
          </h2>
          <p
            className="text-[13px]"
            style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}
          >
            冒険を始める前に、あなたのことを教えてください。
          </p>
        </div>

        {/* 名前 */}
        <div className="mb-4">
          <label
            className="block text-[12px] font-bold mb-2"
            style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}
          >
            あなたの名前（ニックネームでOK）
          </label>
          <input
            className="app-input"
            placeholder="例：しろくま"
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={20}
            autoFocus
          />
        </div>

        {/* 目標 */}
        <div className="mb-6">
          <label
            className="block text-[12px] font-bold mb-2"
            style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}
          >
            英語学習の目標（任意）
          </label>
          <input
            className="app-input"
            placeholder="例：旅行で使いたい"
            value={goal}
            onChange={e => setGoal(e.target.value)}
            maxLength={40}
          />
        </div>

        <button
          onClick={() => canSubmit && onSave(name.trim(), goal.trim())}
          disabled={!canSubmit}
          style={{
            width: '100%',
            fontFamily: "'DotGothic16', sans-serif",
            fontSize: '16px',
            fontWeight: 'bold',
            padding: '16px',
            borderRadius: '14px',
            border: 'none',
            cursor: canSubmit ? 'pointer' : 'not-allowed',
            background: canSubmit
              ? 'linear-gradient(135deg, #FFD700, #FFA500)'
              : 'rgba(255,255,255,0.08)',
            color: canSubmit ? '#1a1000' : 'var(--text3)',
            boxShadow: canSubmit ? '0 4px 16px rgba(255,215,0,0.3)' : 'none',
            transition: 'all 0.2s',
          }}
        >
          {canSubmit ? '⚔ 冒険を始める！' : '名前を入力してください'}
        </button>
      </div>
    </div>
  )
}
