interface Props {
  hearts: number
  maxHearts?: number
}

export function HeartsBar({ hearts, maxHearts = 5 }: Props) {
  return (
    <div className="flex gap-1 text-xl" aria-label={`${hearts} hearts remaining`}>
      {Array.from({ length: maxHearts }, (_, i) => (
        <span key={i} className={i < hearts ? 'opacity-100' : 'opacity-20'}>
          ❤️
        </span>
      ))}
    </div>
  )
}
