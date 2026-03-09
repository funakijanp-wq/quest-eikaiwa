import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'QUEST英会話 — あなたの冒険が始まる',
  description: '英会話学習をRPGゲーム化した継続支援Webアプリ',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DotGothic16: 日本語対応ドット絵フォント / Press Start 2P: 英語タイトル用 / Noto Sans JP: 日本語フォールバック */}
        <link
          href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Press+Start+2P&family=Noto+Sans+JP:wght@400;700&display=swap&subset=japanese"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
