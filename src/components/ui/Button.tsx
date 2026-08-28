import type { ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-brand-700 text-white hover:bg-brand-600 focus-visible:bg-brand-600',
  secondary:
    'border border-brand-700 text-brand-800 hover:bg-brand-50 focus-visible:bg-brand-50',
  ghost: 'text-brand-800 hover:bg-brand-50 focus-visible:bg-brand-50',
}

const baseClasses =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-200'

interface CommonProps {
  variant?: Variant
  className?: string
  children: React.ReactNode
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: undefined
}

interface ButtonAsLink extends CommonProps {
  to: string
  href?: undefined
  onClick?: () => void
}

interface ButtonAsExternalLink extends CommonProps {
  href: string
  to?: undefined
  onClick?: () => void
}

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsExternalLink

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} target="_blank" rel="noopener noreferrer" className={classes} onClick={props.onClick}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
