import { Slot } from '@radix-ui/react-slot'
import * as React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary' | 'active'
  hoverVariant?: 'primary' | 'secondary'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'default',
      hoverVariant = 'primary',
      size = 'default',
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'

    const variantClass = variant !== 'default' ? `button-${variant}` : ''
    const sizeClass = size !== 'default' ? `button-${size}` : ''
    const hoverVariantClass = hoverVariant !== 'primary' ? `button-hover-${hoverVariant}` : ''

    return (
      <Comp
        className={`button ${variantClass} ${hoverVariantClass} ${sizeClass} ${className}`.trim()}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
