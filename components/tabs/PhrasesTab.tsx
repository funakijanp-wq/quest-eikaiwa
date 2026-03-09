'use client'

import { PhraseBookEntry } from '@/types'

interface Props { phraseBook: PhraseBookEntry[] }

export default function PhrasesTab({ phraseBook }: Props) {
  if (phraseBook.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 animate-fade-up"
        style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
      >
        <div className="text-[56px] mb-4">📖</div>
        <div className="text-[16px] font-bold mb-2" style={{ color: 'var(--text)' }}>まだフレーズがありません</div>
        <div className="text-[13px] text-center" style={{ color: 'var(--text2)' }}>
          ホームで「声に出す」を押すと<br />フレーズが記録されます
        </div>
      </div>
    )
  }

  const mastered = phraseBook.filter(p => p.mastered).length

  return (
    <div className="flex flex-col gap-4 animate-fade-up">
      {/* ヘッダー統計 */}
      <div
        className="grid grid-cols-2 gap-3 p-4 rounded-[16px]"
        style={{ background: 'var(--card)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="text-center">
          <div className="text-[28px] font-bold" style={{ fontFamily: "'DotGothic16', sans-serif", color: 'var(--gold)' }}>
            {phraseBook.length}
          </div>
          <div className="text-[11px]" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}>習得フレーズ</div>
        </div>
        <div className="text-center">
          <div className="text-[28px] font-bold" style={{ fontFamily: "'DotGothic16', sans-serif", color: 'var(--green)' }}>
            {mastered}
          </div>
          <div className="text-[11px]" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}>マスター済み</div>
        </div>
      </div>

      {/* フレーズ一覧 */}
      <div>
        <div className="section-title">📖 フレーズ図鑑</div>
        {phraseBook.map((p, i) => (
          <div key={i} className="phrase-row">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-[18px] flex-shrink-0"
              style={{
                background: p.mastered ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.05)',
              }}
            >
              {p.mastered ? '⭐' : '📝'}
            </div>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px] font-bold truncate"
                style={{
                  fontFamily: "'Noto Sans JP', sans-serif",
                  color: p.mastered ? 'var(--green)' : 'var(--text)',
                }}
              >
                {p.en}
              </div>
              <div className="text-[12px] mt-[2px]" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}>
                {p.ja}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-[18px] font-bold" style={{ fontFamily: "'DotGothic16', sans-serif", color: 'var(--blue)' }}>
                {p.used}
              </div>
              <div className="text-[10px]" style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}>回</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
