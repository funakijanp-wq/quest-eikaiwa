export interface PhraseVariation {
  style: 'casual' | 'formal'
  en: string
  ja: string
}

export interface YesNoPhrase {
  en: string
  ja: string
  sit: string
  level: 1 | 2 | 3
  type: 'yes' | 'no'
}

export interface Phrase {
  en: string
  ja: string
  sit: string
  xp: number
  variations?: PhraseVariation[]
  occupation?: string[]
}

export interface Quest {
  id: string
  title: string
  sub: string
  time: string
  xp: number
}

export interface ScheduleItem {
  time: string
  name: string
  desc: string
  icon: string
}

export interface Achievement {
  icon: string
  name: string
  desc: string
  unlocked: boolean
}

export interface PhraseBookEntry {
  en: string
  ja: string
  used: number
  mastered: boolean
}

export interface UpworkMission {
  icon: string
  title: string
  desc: string
}

export interface GameState {
  xp: number
  level: number
  streak: number
  phraseIndex: number
  completedQuests: string[]
  playerName: string
  playerGoal: string
  slots: string[]
  lastActiveDate: string
  totalPhrases: number
  totalMinutes: number
  totalQuestsDone: number
  phraseBook: PhraseBookEntry[]
}
