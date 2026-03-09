'use client'

import { useState, useEffect } from 'react'

const DF = "'DotGothic16', 'Noto Sans JP', sans-serif"
const STORAGE_KEY = 'pwa_banner_dismissed'

export default function AddToHomeScreen() {
  const [show, setShow] = useState(false)
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    // すでに閉じていた場合は表示しない
    if (localStorage.getItem(STORAGE_KEY)) return
    // すでにPWAとして起動中の場合は表示しない
    if (window.matchMedia('(display-mode: standalone)').matches) return

    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as unknown as Record<string, unknown>).MSStream
    setIsIOS(ios)
    setShow(true)
  }, [])

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      className="mb-4 p-4 flex items-start gap-3"
      style={{
        fontFamily: DF,
        background: 'var(--panel)',
        border: '4px solid var(--blue)',
        boxShadow: '0 0 0 2px #000010, inset 0 0 0 2px #000010',
      }}
    >
      <span style={{ fontSize: '22px', flexShrink: 0 }}>📱</span>
      <div className="flex-1 min-w-0">
        <div
          className="text-[13px] font-bold mb-1"
          style={{ color: 'var(--gold)' }}
        >
          ホーム画面に追加すると起動が速くなります
        </div>
        <div
          className="text-[11px]"
          style={{ color: 'var(--text2)' }}
        >
          {isIOS
            ? '① 下の「共有」ボタン → ② 「ホーム画面に追加」'
            : '① ブラウザ右上「⋮」→ ② 「ホーム画面に追加」'}
        </div>
      </div>
      <button
        onClick={dismiss}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text3)',
          fontSize: '18px',
          fontFamily: DF,
          flexShrink: 0,
          lineHeight: 1,
        }}
        aria-label="閉じる"
      >
        ✕
      </button>
    </div>
  )
}
