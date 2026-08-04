import type { HTMLAttributes } from 'react'

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-brand-100 bg-surface-0 p-6 shadow-sm ${className}`}
      {...props}
    />
  )
}
