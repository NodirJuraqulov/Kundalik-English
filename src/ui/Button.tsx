import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'

type Variant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'success' | 'danger'
type Size = 'md' | 'lg' | 'sm'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  block?: boolean
  icon?: ReactNode
  trailing?: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    'bg-brand text-on-brand shadow-[0_3px_0_0_var(--brand-ink)] hover:bg-brand-hover active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--brand-ink)]',
  success:
    'bg-leaf text-white dark:text-[#0f1d15] shadow-[0_3px_0_0_var(--leaf-ink)] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--leaf-ink)]',
  secondary:
    'bg-surface text-ink border-2 border-line-strong shadow-[0_3px_0_0_var(--line-strong)] hover:bg-surface-2 active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--line-strong)]',
  soft: 'bg-brand-soft text-brand-ink hover:brightness-[0.97] dark:hover:brightness-110',
  ghost: 'bg-transparent text-ink-2 hover:bg-surface-2 hover:text-ink',
  danger: 'bg-berry text-white dark:text-[#2a0d13] hover:brightness-105',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-11 px-3.5 text-[0.9375rem] rounded-[12px] gap-1.5',
  md: 'min-h-12 px-5 text-base rounded-[14px] gap-2',
  lg: 'min-h-14 px-6 text-[1.0625rem] rounded-[16px] gap-2.5',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', block, icon, trailing, className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex select-none items-center justify-center font-extrabold tracking-[0.01em] transition-[transform,box-shadow,background-color,filter] duration-150 ease-out',
        'disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none',
        variants[variant],
        sizes[size],
        block && 'w-full',
        className,
      )}
      {...rest}
    >
      {icon && <span className="shrink-0 [&>svg]:size-5" aria-hidden>{icon}</span>}
      {children}
      {trailing && <span className="shrink-0 [&>svg]:size-5" aria-hidden>{trailing}</span>}
    </button>
  )
})

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  tone?: 'plain' | 'soft' | 'brand'
  size?: 'md' | 'lg'
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, tone = 'plain', size = 'md', className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-150 disabled:opacity-40',
        size === 'lg' ? 'size-14 [&>svg]:size-7' : 'size-11 [&>svg]:size-5',
        tone === 'plain' && 'text-ink-2 hover:bg-surface-2 hover:text-ink',
        tone === 'soft' && 'bg-surface-2 text-ink hover:bg-surface-3',
        tone === 'brand' && 'bg-brand-soft text-brand-ink hover:brightness-95 dark:hover:brightness-110',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
})
