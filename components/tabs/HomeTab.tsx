'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Phrase } from '@/types'
import { phrases } from '@/data/phrases'

interface Props {
  currentPhrase: Phrase
  onPractice: () => void
  onNextPhrase: () => void
  onXpGain: (amount: number) => void
}

interface PronunciationResult {
  recognized: string
  score: number
  words: { word: string; correct: boolean }[]
  xp: number
  label: string
}

// Web Speech API型定義（lib.domに含まれていないブラウザ向け）
interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onstart: (() => void) | null
  onresult: ((event: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}
type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance

const OCCUPATION_OPTIONS = [
  { value: 'all', label: '🌍 すべて' },
  { value: 'general', label: '💬 日常会話' },
  { value: 'therapist', label: '🦴 整体師・セラピスト' },
  { value: 'business', label: '💼 営業・ビジネス' },
  { value: 'nurse', label: '🏥 看護師・医療' },
  { value: 'care', label: '👴 介護・福祉' },
  { value: 'trainer', label: '💪 トレーナー・インストラクター' },
]

function normalizeWord(w: string) {
  return w.toLowerCase().replace(/[^a-z']/g, '')
}

function calcPronunciation(phrase: string, recognized: string): PronunciationResult {
  const refWords = phrase.split(/\s+/).map(normalizeWord).filter(Boolean)
  const recWords = recognized.split(/\s+/).map(normalizeWord).filter(Boolean)

  const matched = refWords.filter((w, i) => w === recWords[i]).length
  const score = Math.round((matched / refWords.length) * 100)

  const words = refWords.map((word, i) => ({
    word: phrase.split(/\s+/)[i] ?? word,
    correct: word === recWords[i],
  }))

  let xp = 5
  let label = '🔄 もう一度！ +5XP'
  if (score >= 90) { xp = 30; label = '🏆 Perfect! +30XP' }
  else if (score >= 70) { xp = 20; label = '⭐ Good! +20XP' }
  else if (score >= 50) { xp = 10; label = '👍 Nice try! +10XP' }

  return { recognized, score, words, xp, label }
}

export default function HomeTab({ currentPhrase, onPractice, onNextPhrase, onXpGain }: Props) {
  const [step1, setStep1] = useState(false)
  const [step2, setStep2] = useState(false)
  const [step3, setStep3] = useState(false)
  const [listening, setListening]   = useState(false)
  const [playing, setPlaying]       = useState(false)
  const [copied, setCopied]         = useState(false)
  const [xpGained, setXpGained]     = useState(0)
  const [showComplete, setShowComplete] = useState(false)
  const [pronResult, setPronResult] = useState<PronunciationResult | null>(null)
  const [pronError, setPronError]   = useState<string | null>(null)
  const recognitionRef  = useRef<SpeechRecognitionInstance | null>(null)
  const pronTargetRef   = useRef<string>('')   // 最後にチェックしたフレーズ（リトライ用）

  // アニメーション状態
  const [sliding, setSliding]           = useState(false)
  const [cardKey, setCardKey]           = useState(0)
  const [showGoldFlash, setShowGoldFlash] = useState(false)
  const [xpFloatKey, setXpFloatKey]     = useState(0)
  const [showXpFloat, setShowXpFloat]   = useState(false)
  const [showStamp, setShowStamp]       = useState(false)
  const [dotJustDone, setDotJustDone]   = useState<number | null>(null)
  const [showQuestBanner, setShowQuestBanner] = useState(false)
  const [rainbowThreads, setRainbowThreads]   = useState(false)
  const [showSocialXp, setShowSocialXp] = useState(false)

  // 職業フィルター・バリエーション
  const [selectedOccupation, setSelectedOccupation] = useState('all')
  const [localIdx, setLocalIdx] = useState(0)
  const [showVariations, setShowVariations] = useState(false)

  const skipResetRef = useRef(false)

  // フィルタリングされたフレーズ
  const filteredPhrases = selectedOccupation === 'all'
    ? phrases
    : phrases.filter(p => p.occupation?.includes(selectedOccupation))

  const displayPhrase = filteredPhrases.length > 0
    ? filteredPhrases[localIdx % filteredPhrases.length]
    : currentPhrase

  // フレーズ変更でリセット
  useEffect(() => {
    if (skipResetRef.current) { skipResetRef.current = false; return }
    setStep1(false); setStep2(false); setStep3(false)
    setShowComplete(false); setXpGained(0)
    setShowStamp(false)
    setPronResult(null)
    setPronError(null)
    setShowVariations(false)
    setCardKey(k => k + 1)
    const t = setTimeout(() => setStep1(true), 700)
    return () => clearTimeout(t)
  }, [displayPhrase.en])

  // 職業フィルター変更でリセット
  useEffect(() => {
    setLocalIdx(0)
    setShowVariations(false)
    setStep1(false); setStep2(false); setStep3(false)
    setShowComplete(false); setXpGained(0)
    setShowStamp(false); setPronResult(null); setPronError(null)
    setSliding(true)
    setCardKey(k => k + 1)
    const t = setTimeout(() => {
      setSliding(false)
      setTimeout(() => setStep1(true), 700)
    }, 220)
    return () => clearTimeout(t)
  }, [selectedOccupation])

  // 全ステップ完了 → クリアオーバーレイ
  useEffect(() => {
    if (step1 && step2 && step3 && !showComplete) {
      const t = setTimeout(() => setShowComplete(true), 350)
      return () => clearTimeout(t)
    }
  }, [step1, step2, step3, showComplete])

  const completedCount = [step1, step2, step3].filter(Boolean).length

  /* ── フレーズ切り替え（スライドアニメーション付き） ── */
  const handleNext = useCallback(() => {
    setSliding(true)
    setTimeout(() => {
      skipResetRef.current = true
      setLocalIdx(i => i + 1)
      onNextPhrase()
      setStep1(false); setStep2(false); setStep3(false)
      setShowComplete(false); setXpGained(0)
      setShowStamp(false)
      setPronResult(null)
      setPronError(null)
      setShowVariations(false)
      setSliding(false)
      setCardKey(k => k + 1)
      setTimeout(() => setStep1(true), 700)
    }, 220)
  }, [onNextPhrase])

  /* ── テキスト読み上げ共通（録音中は完全ガード） ── */
  const playText = useCallback((text: string) => {
    if (listening) return   // 録音中は再生禁止
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'en-US'
    utter.rate = 0.85
    window.speechSynthesis.speak(utter)
  }, [listening])

  /* ── お手本を聞くボタン（録音中は完全ガード） ── */
  const handlePlay = useCallback(() => {
    if (playing || listening) return   // 録音中は再生禁止
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(displayPhrase.en)
    utter.lang = 'en-US'
    utter.rate = 0.9
    utter.onstart = () => setPlaying(true)
    utter.onend   = () => setPlaying(false)
    utter.onerror = () => setPlaying(false)
    window.speechSynthesis.speak(utter)
  }, [displayPhrase.en, playing, listening])

  /* ── 発音チェック共通ロジック（メイン・バリエーション共用） ── */
  const handlePronunciationCheck = useCallback((phraseText: string) => {
    pronTargetRef.current = phraseText

    // ① まず全音声を強制停止・再生状態をリセット
    window.speechSynthesis.cancel()
    setPlaying(false)
    setPronError(null)
    setPronResult(null)

    const w = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor
      webkitSpeechRecognition?: SpeechRecognitionConstructor
    }
    const SpeechRecognitionAPI = w.SpeechRecognition || w.webkitSpeechRecognition

    if (!SpeechRecognitionAPI) {
      setPronError('お使いのブラウザは音声認識に対応していません')
      return
    }

    const recognition = new SpeechRecognitionAPI()
    recognitionRef.current = recognition
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      // ③ 認識開始時も念のためキャンセル
      window.speechSynthesis.cancel()
      setListening(true)
      onPractice()
    }

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      const result = calcPronunciation(phraseText, text)
      setPronResult(result)
      setListening(false)

      if (!step2) {
        setStep2(true)
        onXpGain(result.xp)
        setXpGained(p => p + result.xp)

        setShowGoldFlash(true)
        setTimeout(() => setShowGoldFlash(false), 600)

        setXpFloatKey(k => k + 1)
        setShowXpFloat(true)
        setTimeout(() => setShowXpFloat(false), 1200)

        setShowStamp(true)
        setDotJustDone(1)
        setTimeout(() => setDotJustDone(null), 700)
      }
    }

    recognition.onerror = (event) => {
      setListening(false)
      if (event.error === 'not-allowed') {
        setPronError('マイクへのアクセスを許可してください')
      } else if (event.error === 'no-speech') {
        setPronError('音声が検出されませんでした。もう一度試してください')
      } else {
        setPronError('録音エラーが発生しました。もう一度試してください')
      }
    }

    recognition.onend = () => {
      setListening(false)
    }

    // ② 音声が完全に止まるのを待ってから録音開始（500ms）
    setTimeout(() => {
      recognition.start()
    }, 500)
  }, [onPractice, onXpGain, step2])

  /* ── Threads投稿ボタン ── */
  const handleThreads = useCallback(async () => {
    const text =
      `今日の英語フレーズ💬\n` +
      `${displayPhrase.en}\n` +
      `→ ${displayPhrase.ja}\n` +
      `使える場面：${displayPhrase.sit}\n` +
      `#英会話 #毎日英語 #しろくま英会話`
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)

    if (!step3) {
      setStep3(true)
      onXpGain(30)
      setXpGained(p => p + 30)

      // 虹色フラッシュ
      setRainbowThreads(true)
      setTimeout(() => setRainbowThreads(false), 850)

      // 社会的XPフロート
      setShowSocialXp(true)
      setTimeout(() => setShowSocialXp(false), 1500)

      // ドットバウンス（index 2 = step3）
      setDotJustDone(2)
      setTimeout(() => setDotJustDone(null), 700)

      // クエスト完了バナー（step1&step2も済みのはずなので全完了）
      setTimeout(() => {
        setShowQuestBanner(true)
        setTimeout(() => setShowQuestBanner(false), 3500)
      }, 150)
    }
  }, [displayPhrase, onXpGain, step3])

  return (
    <div className="flex flex-col gap-3 animate-fade-up">

      {/* ── ゴールドフラッシュオーバーレイ ── */}
      {showGoldFlash && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            zIndex: 300,
            background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.28) 0%, rgba(255,215,0,0.06) 60%, transparent 100%)',
            animation: 'goldFlash 0.55s ease forwards',
          }}
        />
      )}

      {/* ── XPフロート ── */}
      {showXpFloat && (
        <div
          key={xpFloatKey}
          className="fixed pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            zIndex: 301,
            fontFamily: "'DotGothic16', sans-serif",
            fontSize: '22px',
            color: 'var(--gold)',
            fontWeight: 700,
            textShadow: '0 2px 12px rgba(255,215,0,0.7)',
            animation: 'xpFloat 1.15s ease forwards',
          }}
        >
          🎉 +{pronResult?.xp ?? 20} XP
        </div>
      )}

      {/* ── 社会的XPフロート ── */}
      {showSocialXp && (
        <div
          className="fixed pointer-events-none"
          style={{
            left: '50%',
            top: '58%',
            zIndex: 301,
            fontFamily: "'DotGothic16', sans-serif",
            fontSize: '12px',
            color: 'var(--green)',
            fontWeight: 700,
            textShadow: '0 2px 8px rgba(74,222,128,0.6)',
            whiteSpace: 'nowrap',
            animation: 'socialFloat 1.4s ease forwards',
          }}
        >
          📣 SNS発信 +社会的XP獲得！
        </div>
      )}

      {/* ── クエスト完了バナー ── */}
      {showQuestBanner && (
        <div
          className="fixed left-0 right-0 flex items-center justify-center gap-2 py-3 px-4"
          style={{
            top: '76px',
            zIndex: 60,
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            animation: 'questBannerSlide 3.5s ease forwards',
            fontFamily: "'DotGothic16', sans-serif",
            fontSize: '13px',
            color: '#1a1000',
            fontWeight: 700,
            boxShadow: '0 6px 24px rgba(255,215,0,0.5)',
            letterSpacing: '0.5px',
          }}
        >
          🏆 今日のクエスト完了！おめでとう！
        </div>
      )}

      {/* ── コピー完了トースト ── */}
      <div
        className="fixed top-20 left-1/2 z-50 px-5 py-3 rounded-xl transition-all duration-300"
        style={{
          fontFamily: "'Noto Sans JP', sans-serif",
          fontSize: '13px',
          background: 'var(--green)',
          color: '#0a1a0a',
          fontWeight: 700,
          boxShadow: '0 4px 20px rgba(74,222,128,0.4)',
          whiteSpace: 'nowrap',
          transform: copied ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(-70px)',
          opacity: copied ? 1 : 0,
          pointerEvents: 'none',
        }}
      >
        ✓ コピーしました！Threadsに貼り付けてね
      </div>

      {/* ── クリア画面 ── */}
      {showComplete && (
        <CompletionOverlay
          xp={xpGained}
          onNext={() => { handleNext(); setShowComplete(false) }}
          onClose={() => setShowComplete(false)}
        />
      )}

      {/* ── ① バッジ + メッセージ ── */}
      <div className="flex items-center justify-between">
        <span className="badge-mission">⚡ 今日のミッション</span>
        <span
          className="text-[12px]"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}
        >
          今日はこれだけでOK
        </span>
      </div>

      {/* ── 職業フィルター ── */}
      <div style={{ position: 'relative' }}>
        <select
          value={selectedOccupation}
          onChange={e => {
            setSelectedOccupation(e.target.value)
          }}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: '10px',
            border: '1px solid rgba(255,215,0,0.3)',
            background: 'var(--card)',
            color: 'var(--text)',
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: '13px',
            fontWeight: 700,
            appearance: 'none',
            WebkitAppearance: 'none',
            cursor: 'pointer',
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23FFD700' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
            paddingRight: '32px',
          }}
        >
          {OCCUPATION_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* ── ② メインフレーズカード ── */}
      <div
        key={cardKey}
        className={`phrase-main-card${sliding ? ' sliding' : ''}`}
      >
        {/* 発音練習済みスタンプ */}
        {showStamp && <div className="phrase-stamp">✓ 発音練習済み</div>}

        {/* 英語フレーズ */}
        <div
          className="text-center font-bold leading-snug mb-3"
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: 'clamp(18px, 5vw, 26px)',
            color: 'var(--text)',
            letterSpacing: '0.3px',
          }}
        >
          {displayPhrase.en}
        </div>

        {/* 日本語訳 */}
        <div
          className="text-center text-[15px] mb-4"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}
        >
          {displayPhrase.ja}
        </div>

        {/* バリエーションアコーディオン */}
        {displayPhrase.variations && displayPhrase.variations.length > 0 && (
          <div style={{ marginBottom: '12px' }}>
            <button
              onClick={() => setShowVariations(v => !v)}
              style={{
                width: '100%',
                textAlign: 'left',
                background: 'rgba(255,215,0,0.06)',
                border: '1px solid rgba(255,215,0,0.15)',
                borderRadius: '10px',
                padding: '7px 12px',
                fontFamily: "'Noto Sans JP', sans-serif",
                fontSize: '12px',
                color: 'var(--gold)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>💡 他の言い方を見る</span>
              <span style={{ fontSize: '10px' }}>{showVariations ? '▲' : '▼'}</span>
            </button>
            {showVariations && (
              <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {displayPhrase.variations.map((v, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: v.style === 'casual' ? 'rgba(96,165,250,0.08)' : 'rgba(167,139,250,0.08)',
                      border: `1px solid ${v.style === 'casual' ? 'rgba(96,165,250,0.2)' : 'rgba(167,139,250,0.2)'}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                      <span style={{
                        fontSize: '10px',
                        fontFamily: "'Noto Sans JP', sans-serif",
                        fontWeight: 700,
                        color: v.style === 'casual' ? '#60a5fa' : '#a78bfa',
                        background: v.style === 'casual' ? 'rgba(96,165,250,0.15)' : 'rgba(167,139,250,0.15)',
                        padding: '1px 6px',
                        borderRadius: '4px',
                      }}>
                        {v.style === 'casual' ? 'カジュアル' : 'フォーマル'}
                      </span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          onClick={() => playText(v.en)}
                          disabled={listening}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: listening ? 'not-allowed' : 'pointer',
                            fontSize: '13px',
                            padding: '2px 5px',
                            lineHeight: 1,
                            opacity: listening ? 0.3 : 0.75,
                            borderRadius: '6px',
                          }}
                          title="お手本を聞く"
                        >
                          🔊
                        </button>
                        <button
                          onClick={() => !listening && handlePronunciationCheck(v.en)}
                          disabled={listening}
                          style={{
                            background: listening ? 'rgba(239,68,68,0.08)' : 'rgba(255,215,0,0.08)',
                            border: `1px solid ${listening ? 'rgba(239,68,68,0.2)' : 'rgba(255,215,0,0.2)'}`,
                            cursor: listening ? 'not-allowed' : 'pointer',
                            fontSize: '11px',
                            padding: '2px 6px',
                            lineHeight: 1,
                            borderRadius: '6px',
                            color: listening ? '#ef4444' : 'var(--gold)',
                            fontFamily: "'Noto Sans JP', sans-serif",
                            fontWeight: 700,
                            opacity: listening ? 0.5 : 1,
                          }}
                          title="発音チェック"
                        >
                          🎤
                        </button>
                      </div>
                    </div>
                    <div style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>
                      {v.en}
                    </div>
                    <div style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>
                      {v.ja}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 使える場面 + 次へボタン */}
        <div className="flex items-center justify-between">
          <span className="badge-situation">🎯 {displayPhrase.sit}</span>
          <button
            onClick={handleNext}
            disabled={sliding}
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: '12px',
              color: 'var(--text3)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            次へ →
          </button>
        </div>
      </div>

      {/* ── 発音チェック結果パネル ── */}
      {(pronResult || pronError || listening) && (
        <PronunciationPanel
          result={pronResult}
          error={pronError}
          listening={listening}
          onRetry={() => { setPronResult(null); setPronError(null); handlePronunciationCheck(pronTargetRef.current || displayPhrase.en) }}
        />
      )}

      {/* ── ③ アクションボタン ── */}
      <div className="flex flex-col gap-3">
        {/* お手本 + 発音チェック */}
        <div className="grid grid-cols-2 gap-3">
          <button
            className="btn-gold-main"
            onClick={handlePlay}
            disabled={playing}
          >
            <span>{playing ? '♪' : '🔊'}</span>
            <span>{playing ? '再生中...' : 'お手本を聞く'}</span>
          </button>

          <button
            className={`btn-gold-main ${step2 ? 'done' : ''} ${listening ? 'pron-listening' : ''}`}
            onClick={listening ? undefined : () => handlePronunciationCheck(displayPhrase.en)}
            disabled={listening}
            style={listening ? { animation: 'micPulse 0.8s ease-in-out infinite' } : undefined}
          >
            <span>{listening ? '🔴' : step2 ? '✓' : '🎤'}</span>
            <span>{listening ? '聞いています...' : step2 ? '完了！' : '発音チェック'}</span>
          </button>
        </div>

        {/* Threads投稿 */}
        <button
          className={`btn-green-main ${step3 ? 'done' : ''} ${rainbowThreads ? 'rainbow-flash' : ''}`}
          onClick={handleThreads}
        >
          <span>{step3 ? '✓' : '📤'}</span>
          <span>{step3 ? 'コピー済み' : 'Threads投稿'}</span>
        </button>
      </div>

      {/* ── ④ 進捗ドット ── */}
      <div className="flex items-center justify-center gap-4 py-1">
        <span
          className="text-[12px]"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text3)' }}
        >
          今日の達成度
        </span>
        {[
          { done: step1, active: !step1 },
          { done: step2, active: step1 && !step2 },
          { done: step3, active: step2 && !step3 },
        ].map((s, i) => (
          <div
            key={i}
            className={[
              'progress-dot',
              s.done ? 'done' : s.active ? 'current' : 'pending',
              dotJustDone === i ? 'dot-bounce' : '',
            ].join(' ')}
          />
        ))}
        <span
          className="text-[12px] font-bold"
          style={{
            fontFamily: "'DotGothic16', sans-serif",
            color: completedCount === 3 ? 'var(--green)' : 'var(--text3)',
          }}
        >
          {completedCount}/3
        </span>
      </div>

    </div>
  )
}

/* ── 発音チェック結果パネル ── */
function PronunciationPanel({
  result, error, listening, onRetry,
}: {
  result: PronunciationResult | null
  error: string | null
  listening: boolean
  onRetry: () => void
}) {
  if (listening) {
    return (
      <div
        className="rounded-2xl p-4 text-center"
        style={{
          background: 'rgba(239,68,68,0.08)',
          border: '1px solid rgba(239,68,68,0.3)',
        }}
      >
        <div
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: '14px',
            color: '#ef4444',
            fontWeight: 700,
            animation: 'micPulse 0.8s ease-in-out infinite',
          }}
        >
          🎙️ 聞いています...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="rounded-2xl p-4 text-center"
        style={{
          background: 'rgba(239,68,68,0.08)',
          border: '1px solid rgba(239,68,68,0.3)',
        }}
      >
        <div
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: '13px',
            color: '#ef4444',
            marginBottom: '10px',
          }}
        >
          ⚠️ {error}
        </div>
        <button
          onClick={onRetry}
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: '13px',
            fontWeight: 700,
            padding: '8px 20px',
            borderRadius: '10px',
            border: 'none',
            background: 'rgba(239,68,68,0.15)',
            color: '#ef4444',
            cursor: 'pointer',
          }}
        >
          もう一度
        </button>
      </div>
    )
  }

  if (!result) return null

  const scoreColor = result.score >= 90 ? '#FFD700' : result.score >= 70 ? '#4ade80' : result.score >= 50 ? '#60a5fa' : '#ef4444'

  return (
    <div
      className="rounded-2xl p-4"
      style={{
        background: 'var(--card)',
        border: '1px solid rgba(255,255,255,0.08)',
        animation: 'scaleIn 0.25s ease',
      }}
    >
      {/* スコア */}
      <div className="text-center mb-3">
        <div
          style={{
            fontFamily: "'DotGothic16', sans-serif",
            fontSize: '48px',
            color: scoreColor,
            lineHeight: 1,
            textShadow: `0 0 20px ${scoreColor}55`,
          }}
        >
          {result.score}
        </div>
        <div
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: '11px',
            color: 'var(--text3)',
          }}
        >
          点 / 100点
        </div>
        <div
          className="mt-1"
          style={{
            fontFamily: "'DotGothic16', sans-serif",
            fontSize: '13px',
            color: scoreColor,
          }}
        >
          {result.label}
        </div>
      </div>

      {/* 認識テキスト */}
      <div
        className="text-center text-[12px] mb-3 px-2"
        style={{
          fontFamily: "'Noto Sans JP', sans-serif",
          color: 'var(--text3)',
        }}
      >
        認識: &ldquo;{result.recognized}&rdquo;
      </div>

      {/* 単語ハイライト */}
      <div className="flex flex-wrap justify-center gap-1 mb-4">
        {result.words.map((w, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: '13px',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: '8px',
              background: w.correct ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.15)',
              color: w.correct ? '#4ade80' : '#ef4444',
              border: `1px solid ${w.correct ? 'rgba(74,222,128,0.3)' : 'rgba(239,68,68,0.3)'}`,
            }}
          >
            {w.word}
          </span>
        ))}
      </div>

      {/* もう一度ボタン */}
      <button
        onClick={onRetry}
        style={{
          width: '100%',
          fontFamily: "'Noto Sans JP', sans-serif",
          fontSize: '13px',
          fontWeight: 700,
          padding: '10px',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(255,255,255,0.05)',
          color: 'var(--text2)',
          cursor: 'pointer',
        }}
      >
        🔄 もう一度チャレンジ
      </button>
    </div>
  )
}

/* ── クリア完了オーバーレイ ── */
function CompletionOverlay({
  xp, onNext, onClose,
}: { xp: number; onNext: () => void; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="w-full max-w-sm p-8 text-center"
        style={{
          background: 'var(--card)',
          borderRadius: '24px',
          border: '1px solid rgba(255,215,0,0.2)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 40px rgba(255,215,0,0.08)',
          animation: 'scaleIn 0.3s ease',
        }}
      >
        <div className="text-[64px] mb-3" style={{ animation: 'starPop 0.5s ease' }}>⭐</div>

        <div
          className="text-[22px] font-bold mb-1"
          style={{ fontFamily: "'DotGothic16', sans-serif", color: 'var(--gold)' }}
        >
          今日もクリア！
        </div>

        <div
          className="text-[13px] mb-5"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: 'var(--text2)' }}
        >
          これだけでOK。また明日も続けよう！
        </div>

        {xp > 0 && (
          <div
            className="text-[28px] font-bold mb-5 py-3 rounded-xl"
            style={{
              fontFamily: "'DotGothic16', sans-serif",
              color: 'var(--green)',
              background: 'rgba(74,222,128,0.08)',
              border: '1px solid rgba(74,222,128,0.2)',
            }}
          >
            +{xp} EXP
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onNext}
            style={{
              flex: 1,
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: '14px',
              fontWeight: 700,
              padding: '14px',
              borderRadius: '14px',
              border: 'none',
              background: 'linear-gradient(135deg, #FFD700, #FFA500)',
              color: '#1a1000',
              boxShadow: '0 4px 16px rgba(255,215,0,0.3)',
              cursor: 'pointer',
            }}
          >
            次のフレーズ ▶
          </button>
          <button
            onClick={onClose}
            className="btn-ghost"
            style={{ flex: 1, fontSize: '14px' }}
          >
            また明日！
          </button>
        </div>
      </div>
    </div>
  )
}
