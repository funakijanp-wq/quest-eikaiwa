'use client'

import { useState } from 'react'
import { useGameState } from '@/hooks/useGameState'
import AppHeader from './AppHeader'
import BottomNav, { Tab } from './BottomNav'
import LevelUpToast from './LevelUpToast'
import SettingsModal from './SettingsModal'
import SetupModal from './SetupModal'
import HomeTab from './tabs/HomeTab'
import DailyQuestTab from './tabs/DailyQuestTab'
import PhrasesTab from './tabs/PhrasesTab'
import AchievementsTab from './tabs/AchievementsTab'

export default function QuestApp() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [showSettings, setShowSettings] = useState(false)

  const { state, showLevelUp, newLevelNum, achievements, currentPhrase, actions } =
    useGameState()

  // 初回セットアップ：名前が未設定の場合にモーダルを表示
  const needsSetup = !state.playerName

  const handleSetup = (name: string, goal: string) => {
    actions.saveSettings(name, goal, state.slots)
  }

  const handleReset = () => {
    if (window.confirm('今日のクエストをリセットしますか？')) actions.resetDay()
  }

  return (
    <>
      {/* ── 各種モーダル・トースト ── */}
      <LevelUpToast show={showLevelUp} level={newLevelNum} />
      {needsSetup && <SetupModal onSave={handleSetup} />}
      <SettingsModal
        open={showSettings}
        state={state}
        onClose={() => setShowSettings(false)}
        onSave={actions.saveSettings}
      />

      {/* ── マップ背景（上部のみ） ── */}
      <div className="map-bg-strip" />

      {/* ── コンパクトヘッダー（固定） ── */}
      <AppHeader state={state} onSettingsOpen={() => setShowSettings(true)} />

      {/* ── メインコンテンツ（固定ヘッダー＋ナビ分の余白） ── */}
      <main
        className="relative z-10 max-w-[430px] mx-auto px-4"
        style={{ paddingTop: '82px', paddingBottom: '80px', minHeight: '100vh' }}
      >
        {/* アプリタイトル（ホームのみ表示） */}
        {activeTab === 'home' && (
          <div className="text-center pt-2 pb-1">
            <h1
              className="text-[20px]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                color: 'var(--gold)',
                textShadow: '2px 2px 0 #000',
                letterSpacing: '1px',
                lineHeight: 1.4,
              }}
            >
              QUEST英会話
            </h1>
          </div>
        )}

        {/* ── タブコンテンツ ── */}
        {activeTab === 'home' && (
          <HomeTab
            currentPhrase={currentPhrase}
            onPractice={actions.practicePhrase}
            onNextPhrase={actions.nextPhrase}
            onXpGain={actions.gainXP}
          />
        )}
        {activeTab === 'quests' && (
          <DailyQuestTab
            completedQuests={state.completedQuests}
            currentPhrase={currentPhrase}
            onToggleQuest={actions.toggleQuest}
            onPractice={actions.practicePhrase}
            onNextPhrase={actions.nextPhrase}
          />
        )}
        {activeTab === 'phrases' && <PhrasesTab phraseBook={state.phraseBook} />}
        {activeTab === 'achieve' && <AchievementsTab achievements={achievements} state={state} />}

        {/* ── フッターアクション（クエストタブのリセットのみ） ── */}
        {activeTab === 'quests' && (
          <div
            className="flex justify-center mt-6 pt-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <button
              className="btn-ghost"
              onClick={handleReset}
              style={{ fontSize: '12px' }}
            >
              🔄 リセット
            </button>
          </div>
        )}
      </main>

      {/* ── ボトムナビ（固定） ── */}
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </>
  )
}
