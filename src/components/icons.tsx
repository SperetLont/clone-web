import type { SVGProps } from 'react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#F8D419" />
      <g fill="#093E31">
        <rect x="15.7" y="6.4" width="8.6" height="8.6" rx="2.6" transform="rotate(45 20 10.7)" />
        <rect x="15.7" y="25" width="8.6" height="8.6" rx="2.6" transform="rotate(45 20 29.3)" />
        <rect x="6.4" y="15.7" width="8.6" height="8.6" rx="2.6" transform="rotate(45 10.7 20)" />
        <rect x="25" y="15.7" width="8.6" height="8.6" rx="2.6" transform="rotate(45 29.3 20)" />
      </g>
    </svg>
  )
}

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function BoxedArrow({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-[10px] border-2 border-current ${className}`}>
      <ArrowUpRight className="h-[55%] w-[55%]" />
    </span>
  )
}

export function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function YouTube(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Linkedin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.4 9h3.16v11H3.4zM9.2 9h3.03v1.5h.04c.42-.8 1.45-1.64 2.99-1.64 3.2 0 3.79 2.1 3.79 4.84V20h-3.16v-4.86c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.27-1.87 2.57V20H9.2z" />
    </svg>
  )
}

export function Twitter(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2.6h3.3l-7.2 8.2 8.5 11.3h-6.7l-5.2-6.9-6 6.9H1.5l7.7-8.8L1 2.6h6.8l4.7 6.3zm-1.2 17.8h1.8L7.1 4.4H5.1z" />
    </svg>
  )
}
