'use client'

import { PhraseBookEntry } from '@/types'
import { yesno } from '@/data/yesno'

interface Props { phraseBook: PhraseBookEntry[] }

function Casualnessdots({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span style={{ letterSpacing: '2px', fontSize: '11px' }}>
      {[1, 2, 3].map(i => (
        <span
          key={i}
          style={{ color: i <= level ? 'var(--gold)' : 'var(--text3)' }}
        >
          {i <= level ? '●' : '○'}
        </span>
      ))}
    </span>
  )
}

export default function PhrasesTab({ phraseBook }: Props) {
  const yesItems = yesno.filter(p => p.type === 'yes')
  const noItems  = yesno.filter(p => p.type === 'no')

  if (phraseBook.length === 0) {
    return (
      <div
        className="flex flex-col gap-4 animate-fade-up"
        style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
      >
        <div
          className="flex flex-col items-center justify-center py-16"
        >
          <div className="text-[56px] mb-4">📖</div>
          <div className="text-[16px] font-bold mb-2" style={{ color: 'var(--text)' }}>まだフレーズがありません</div>
          <div className="text-[13px] text-center" style={{ color: 'var(--text2)' }}>
            ホームで「声に出す」を押すと<br />フレーズが記録されます
          </div>
        </div>

        <YesNoSection yesItems={yesItems} noItems={noItems} />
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

      {/* Yes/No セクション */}
      <YesNoSection yesItems={yesItems} noItems={noItems} />
    </div>
  )
}

function YesNoSection({
  yesItems,
  noItems,
}: {
  yesItems: typeof yesno
  noItems: typeof yesno
}) {
  return (
    <div className="flex flex-col gap-4">
      {/* Yes バリエーション */}
      <div>
        <div className="section-title">✅ Yesのバリエーション</div>
        <div className="flex flex-col gap-2">
          {yesItems.map((p, i) => (
            <div
              key={i}
              style={{
                padding: '10px 14px',
                borderRadius: '12px',
                background: 'var(--card)',
                border: '1px solid rgba(74,222,128,0.15)',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--text)',
                      marginBottom: '2px',
                    }}
                  >
                    {p.en}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '12px',
                      color: 'var(--text2)',
                      marginBottom: '4px',
                    }}
                  >
                    {p.ja}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '11px',
                      color: 'var(--text3)',
                    }}
                  >
                    🎯 {p.sit}
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '2px',
                    flexShrink: 0,
                  }}
                >
                  <Casualnessdots level={p.level} />
                  <span
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '10px',
                      color: 'var(--text3)',
                    }}
                  >
                    カジュアル度
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* No バリエーション */}
      <div>
        <div className="section-title">❌ Noのバリエーション</div>
        <div className="flex flex-col gap-2">
          {noItems.map((p, i) => (
            <div
              key={i}
              style={{
                padding: '10px 14px',
                borderRadius: '12px',
                background: 'var(--card)',
                border: '1px solid rgba(239,68,68,0.15)',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--text)',
                      marginBottom: '2px',
                    }}
                  >
                    {p.en}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '12px',
                      color: 'var(--text2)',
                      marginBottom: '4px',
                    }}
                  >
                    {p.ja}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '11px',
                      color: 'var(--text3)',
                    }}
                  >
                    🎯 {p.sit}
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '2px',
                    flexShrink: 0,
                  }}
                >
                  <Casualnessdots level={p.level} />
                  <span
                    style={{
                      fontFamily: "'Noto Sans JP', sans-serif",
                      fontSize: '10px',
                      color: 'var(--text3)',
                    }}
                  >
                    カジュアル度
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
