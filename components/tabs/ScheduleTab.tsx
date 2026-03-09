'use client'

import { ScheduleItem } from '@/types'

interface Props {
  schedule: ScheduleItem[]
  onOpenSettings: () => void
}

export default function ScheduleTab({ schedule, onOpenSettings }: Props) {
  const now = new Date()
  const hour = now.getHours()

  return (
    <div className="rpg-panel">
      <div className="panel-title">🗓 今日の学習スケジュール</div>
      <p className="text-[12px] text-g-text2 mb-4">
        30分を3〜4セッションに分割。毎回10分以内で完了できます。
      </p>

      {schedule.map((s, i) => {
        const slotHour = parseInt(s.time.split(':')[0], 10)
        const active = Math.abs(hour - slotHour) <= 1
        const done = hour > slotHour + 1

        return (
          <div key={i} className={`time-slot ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
            <span className="text-[20px] flex-shrink-0">{s.icon}</span>
            <div className="flex-1">
              <div className="text-[13px] font-medium text-g-text">{s.name}</div>
              <div className="text-[11px] text-g-text2 mt-[2px]">{s.desc}</div>
            </div>
            <div
              className="flex-shrink-0 text-[11px] font-cinzel"
              style={{ color: active ? 'var(--blue)' : 'var(--text3)' }}
            >
              {s.time}
            </div>
          </div>
        )
      })}

      <div className="h-px my-4" style={{ background: 'var(--border)' }} />

      <div className="text-center">
        <button className="btn btn-outline text-[12px]" onClick={onOpenSettings}>
          ⚙ 休憩時間をカスタマイズ
        </button>
      </div>
    </div>
  )
}
