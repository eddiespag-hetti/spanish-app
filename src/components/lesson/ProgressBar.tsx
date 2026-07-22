interface Props {
  index: number
  total: number
}

export function ProgressBar({ index, total }: Props) {
  const pct = Math.min(100, Math.round((index / total) * 100))
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200">
      <div
        className="h-full rounded-full bg-emerald-500 transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
