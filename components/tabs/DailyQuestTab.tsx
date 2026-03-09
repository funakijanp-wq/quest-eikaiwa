'use client'

import { useState } from 'react'
import { Phrase } from '@/types'
import { quests } from '@/data/quests'
import { UPWORK_MISSIONS } from '@/data/schedule'

interface Props {
  completedQuests: string[]
  currentPhrase: Phrase
  onToggleQuest: (id: string) => void
  onPractice: () => void
  onNextPhrase: () => void
}

export default function DailyQuestTab({
  completedQuests, currentPhrase, onToggleQuest, onPractice, onNextPhrase,
}: Props) {
  const [practicing, setPracticing] = useState(false)

  const handlePractice = () => {
    onPractice()
    setPracticing(true)
    setTimeout(() => setPracticing(false), 2200)
  }

  const done = completedQuests.length

  return (
    <div className="flex flex-col gap-4 animate-fade-up">

      {/* ── フレーズ（コンパクト） ── */}
      <div
        className="p-5 rounded-[18px]"
        style={{
          background: 'linear-gradient(145deg, var(--card2), var(--card))',
          border: '1px solid rgba(96,165,250,0.18)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
      >
        <div
          className="text-[11px] mb-3"
          style={{ fontFamily: "'DotGothic16', sans-serif", color: 'var(--blue)', letterSpacing: '1.5px' }}
        >
          ✦ 今日のフレーズ
        </div>
        <div
          className="font-bold leading-snug mb-2 text-[17px]"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text)' }}
        >
          {currentPhrase.en}
        </div>
        <div className="text-[13px] mb-3" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}>
          {currentPhrase.ja}
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            className="btn-gold-main"
            style={{ fontSize: '13px', padding: '10px 16px', borderRadius: '10px' }}
            onClick={handlePractice}
            disabled={practicing}
          >
            {practicing ? '♪ 再生中' : '🎤 声に出す'}
          </button>
          <button
            className="btn-ghost"
            style={{ fontSize: '12px', padding: '10px 14px' }}
            onClick={onNextPhrase}
          >
            次へ →
          </button>
        </div>
      </div>

      {/* ── デイリークエスト ── */}
      <div>
        <div className="section-title">⚔ 本日のクエスト</div>

        {quests.map(q => {
          const isDone = completedQuests.includes(q.id)
          return (
            <div
              key={q.id}
              className={`quest-row ${isDone ? 'done' : ''}`}
              onClick={() => onToggleQuest(q.id)}
            >
              <div className={`quest-check ${isDone ? 'checked' : ''}`}>
                {isDone ? '✓' : ''}
              </div>
              <div className="flex-1 min-w-0">
                <div
                  className="quest-text text-[14px] font-medium"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text)' }}
                >
                  {q.title}
                </div>
                <div
                  className="text-[11px] mt-1"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}
                >
                  {q.sub}
                </div>
              </div>
              <span className="xp-tag">+{q.xp}</span>
            </div>
          )
        })}

        {/* 進捗 */}
        <div
          className="flex items-center justify-between px-1 mt-2"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          <span className="text-[12px]" style={{ color: 'var(--text3)' }}>本日の進捗</span>
          <span
            className="text-[13px] font-bold"
            style={{ fontFamily: "'DotGothic16', sans-serif", color: done === 3 ? 'var(--green)' : 'var(--gold)' }}
          >
            {done} / {quests.length}
          </span>
        </div>
      </div>

      {/* ── Upworkセクション ── */}
      <div
        className="p-4 rounded-[16px]"
        style={{
          background: 'rgba(74,222,128,0.05)',
          border: '1px solid rgba(74,222,128,0.15)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[18px]">💰</span>
          <span style={{ fontFamily: "'DotGothic16', sans-serif", fontSize: '12px', color: 'var(--green)' }}>
            EARN WHILE YOU LEARN
          </span>
        </div>
        <p className="text-[12px] mb-3" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}>
          今日学んだフレーズをUpworkで実際に使って稼ぐ
        </p>
        {UPWORK_MISSIONS.map((m, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-3 mb-2 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <span className="text-[16px] flex-shrink-0 mt-[1px]">{m.icon}</span>
            <div>
              <div className="text-[13px] font-bold mb-1" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text)' }}>{m.title}</div>
              <div className="text-[11px]" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}>{m.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
