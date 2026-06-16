/* Hand-drawn marker scribbles used as accent decorations (yellow). */

export function ScribbleSwoosh({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 78c22-44 40-60 52-58 13 2 9 44 18 46 12 3 40-40 96-54"
        stroke="#F8D419"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ScribbleSparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <g stroke="#F8D419" strokeWidth="11" strokeLinecap="round">
        <path d="M96 20 70 52" />
        <path d="M104 54 74 66" />
        <path d="M60 14 56 50" />
      </g>
    </svg>
  )
}

export function ScribbleBolt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 150" className={className} fill="none" aria-hidden="true">
      <path
        d="M54 8 20 78h28L34 142l44-86H46z"
        fill="#F8D419"
        stroke="#F8D419"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
