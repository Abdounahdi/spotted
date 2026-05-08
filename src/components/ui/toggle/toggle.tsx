'use client'

import * as TogglePrimitive from '@radix-ui/react-toggle'
import type * as React from 'react'

import { cn } from '@/lib/cn'

const toggleVariants = {
  variant: {
    default: 'toggle-default',
    outline: 'toggle-outline',
  },
  size: {
    default: 'toggle-default-size',
    sm: 'toggle-sm',
    lg: 'toggle-lg',
  },
}

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & {
  variant?: keyof typeof toggleVariants.variant
  size?: keyof typeof toggleVariants.size
}) {
  return (
    <TogglePrimitive.Root
      data-slot='toggle'
      className={cn(
        'toggle',
        toggleVariants.variant[variant || 'default'],
        toggleVariants.size[size || 'default'],
        className
      )}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
