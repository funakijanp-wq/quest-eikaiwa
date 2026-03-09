'use client'

import { useState, useEffect, useCallback } from 'react'
import { GameState, PhraseBookEntry } from '@/types'
import { loadState, saveState } from '@/lib/storage'
import { quests } from '@/data/quests'
import { phrases } from '@/data/phrases'
import { ACHIEVEMENTS, checkAchievements } from '@/data/achievements'
import { DEFAULT_SCHEDULE } from '@/data/schedule'

const today = () => new Date().toISOString().slice(0, 10)

const DEFAULT_STATE: GameState = {
  xp: 0,
  level: 1,
  streak: 0,
  phraseIndex: 0,
  completedQuests: [],
  playerName: '',
  playerGoal: '',
  slots: ['11:15〜13:00', '14:30〜15:15', '16:45〜17:30', '21:30以降'],
  lastActiveDate: today(),
  totalPhrases: 0,
  totalMinutes: 0,
  totalQuestsDone: 0,
  phraseBook: [],
}

export function useGameState() {
  const [state, setState] = useState<GameState>(DEFAULT_STATE)
  const [mounted, setMounted] = useState(false)
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [newLevelNum, setNewLevelNum] = useState(1)
  const [achievements, setAchievements] = useState(ACHIEVEMENTS)

  // Load from localStorage after mount
  useEffect(() => {
    setMounted(true)
    const saved = loadState()
    if (saved) {
      setState(saved)
      // If missed more than 1 day, reset streak (but don't update lastActiveDate —
      // that only moves forward when the user actually practices)
      const last = saved.lastActiveDate
      const diff = (new Date(today()).getTime() - new Date(last).getTime()) / 86400000
      if (diff > 1) {
        setState(s => ({ ...s, streak: 0 }))
      }
    }
  }, [])

  // Persist on every state change (after mount)
  useEffect(() => {
    if (mounted) saveState(state)
  }, [state, mounted])

  const xpForNext = (level: number) => level * 500

  const gainXP = useCallback((amount: number) => {
    setState(prev => {
      let xp = prev.xp + amount
      let level = prev.level
      const needed = xpForNext(level)
      if (xp >= needed) {
        xp -= needed
        level++
        setNewLevelNum(level)
        setShowLevelUp(true)
        setTimeout(() => setShowLevelUp(false), 3500)
      }
      return { ...prev, xp, level }
    })
  }, [])

  const toggleQuest = useCallback((id: string) => {
    setState(prev => {
      const done = prev.completedQuests.includes(id)
      const quest = quests.find(q => q.id === id)
      if (!quest) return prev

      const completedQuests = done
        ? prev.completedQuests.filter(q => q !== id)
        : [...prev.completedQuests, id]

      const xpDelta = done ? -quest.xp : quest.xp
      let xp = Math.max(0, prev.xp + xpDelta)
      let level = prev.level
      const totalQuestsDone = done ? prev.totalQuestsDone - 1 : prev.totalQuestsDone + 1

      if (!done) {
        const needed = xpForNext(level)
        if (xp >= needed) {
          xp -= needed
          level++
          setNewLevelNum(level)
          setShowLevelUp(true)
          setTimeout(() => setShowLevelUp(false), 3500)
        }
      }

      const updated = { ...prev, completedQuests, xp, level, totalQuestsDone }
      setAchievements(a => checkAchievements(a, {
        streak: updated.streak,
        totalPhrases: updated.totalPhrases,
        totalQuestsDone: updated.totalQuestsDone,
        level: updated.level,
        completedQuestsToday: updated.completedQuests.length,
      }))
      return updated
    })
  }, [])

  const practicePhrase = useCallback(() => {
    setState(prev => {
      const phrase = phrases[prev.phraseIndex]
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utt = new SpeechSynthesisUtterance(phrase.en)
        utt.lang = 'en-US'
        utt.rate = 0.85
        window.speechSynthesis.speak(utt)
      }
      // Add phrase to book if not already in
      const alreadyIn = prev.phraseBook.some(p => p.en === phrase.en)
      const phraseBook: PhraseBookEntry[] = alreadyIn
        ? prev.phraseBook.map(p =>
            p.en === phrase.en
              ? { ...p, used: p.used + 1, mastered: p.used + 1 >= 5 }
              : p
          )
        : [...prev.phraseBook, { en: phrase.en, ja: phrase.ja, used: 1, mastered: false }]

      const totalPhrases = phraseBook.length

      // Increment streak on first practice of the day
      const todayDate = today()
      let streak = prev.streak
      let lastActiveDate = prev.lastActiveDate
      if (lastActiveDate !== todayDate) {
        const diff = (new Date(todayDate).getTime() - new Date(lastActiveDate).getTime()) / 86400000
        streak = diff <= 1 ? streak + 1 : 1
        lastActiveDate = todayDate
      }

      return { ...prev, xp: prev.xp + 5, totalPhrases, phraseBook, streak, lastActiveDate }
    })
  }, [])

  const nextPhrase = useCallback(() => {
    setState(prev => ({
      ...prev,
      phraseIndex: (prev.phraseIndex + 1) % phrases.length,
    }))
  }, [])

  const resetDay = useCallback(() => {
    setState(prev => ({ ...prev, completedQuests: [] }))
  }, [])

  const saveSettings = useCallback((
    name: string,
    goal: string,
    slots: string[]
  ) => {
    setState(prev => ({ ...prev, playerName: name, playerGoal: goal, slots }))
  }, [])

  // Build schedule with user-customized slot times
  const schedule = DEFAULT_SCHEDULE.map((item, i) => ({
    ...item,
    time: state.slots[i] ?? item.time,
  }))

  return {
    state,
    mounted,
    showLevelUp,
    newLevelNum,
    achievements,
    schedule,
    currentPhrase: phrases[state.phraseIndex],
    actions: {
      toggleQuest,
      practicePhrase,
      nextPhrase,
      resetDay,
      saveSettings,
      gainXP,
    },
  }
}
