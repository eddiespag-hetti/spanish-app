interface Props {
  activityLog: Record<string, number>
  weeks?: number
}

function toDateStr(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function levelFor(xp: number): string {
  if (xp <= 0) return 'bg-neutral-100'
  if (xp < 15) return 'bg-emerald-200'
  if (xp < 30) return 'bg-emerald-400'
  return 'bg-emerald-600'
}

export function ActivityCalendar({ activityLog, weeks = 10 }: Props) {
  const days = weeks * 7
  const today = new Date()
  const cells = Array.from({ length: days }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (days - 1 - i))
    const dateStr = toDateStr(d)
    return { dateStr, xp: activityLog[dateStr] ?? 0 }
  })

  return (
    <div className="grid grid-flow-col grid-rows-7 gap-1" aria-label="Activity calendar">
      {cells.map((cell) => (
        <div
          key={cell.dateStr}
          title={`${cell.dateStr}: ${cell.xp} XP`}
          className={`h-3 w-3 rounded-sm ${levelFor(cell.xp)}`}
        />
      ))}
    </div>
  )
}
