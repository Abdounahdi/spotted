import type { ComponentProps } from 'react'

interface BadgeProps extends ComponentProps<'span'> {
  variant?: 'default' | 'green' | 'blue' | 'orange' | 'secondary' | 'destructive' | 'outline'
  className?: string
}

export const Badge = ({ className = '', variant = 'default', ...props }: BadgeProps) => {
  const variantClass = `badge-${variant}`

  return <span className={`badge ${variantClass} ${className}`} {...props} />
}
