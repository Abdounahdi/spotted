'use client'

import * as SheetPrimitive from '@radix-ui/react-dialog'
import type * as React from 'react'
import { Icon } from '@/components/ui/icon'

export const Sheet = ({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) => {
  return <SheetPrimitive.Root data-slot='sheet' {...props} />
}

export const SheetTrigger = ({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>) => {
  return <SheetPrimitive.Trigger data-slot='sheet-trigger' {...props} />
}

export const SheetClose = ({ ...props }: React.ComponentProps<typeof SheetPrimitive.Close>) => {
  return <SheetPrimitive.Close data-slot='sheet-close' {...props} />
}

export const SheetPortal = ({ ...props }: React.ComponentProps<typeof SheetPrimitive.Portal>) => {
  return <SheetPrimitive.Portal data-slot='sheet-portal' {...props} />
}

export const SheetOverlay = ({
  className = '',
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) => {
  return (
    <SheetPrimitive.Overlay
      data-slot='sheet-overlay'
      className={`sheet-overlay ${className}`.trim()}
      {...props}
    />
  )
}

export const SheetContent = ({
  className = '',
  children,
  side = 'right',
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: 'top' | 'right' | 'bottom' | 'left'
}) => {
  const sideClass = `sheet-content-${side}`

  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot='sheet-content'
        className={`sheet-content ${sideClass} ${className}`.trim()}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className='sheet-content-close'>
          <Icon name='Close01' size={20} strokeWidth={2} color='currentColor' />
          <span className='sheet-content-sr-only'>Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

export const SheetHeader = ({ className = '', ...props }: React.ComponentProps<'div'>) => {
  return <div data-slot='sheet-header' className={`sheet-header ${className}`.trim()} {...props} />
}

export const SheetFooter = ({ className = '', ...props }: React.ComponentProps<'div'>) => {
  return <div data-slot='sheet-footer' className={`sheet-footer ${className}`.trim()} {...props} />
}

export const SheetTitle = ({
  className = '',
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) => {
  return (
    <SheetPrimitive.Title
      data-slot='sheet-title'
      className={`sheet-title ${className}`.trim()}
      {...props}
    />
  )
}

export const SheetDescription = ({
  className = '',
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) => {
  return (
    <SheetPrimitive.Description
      data-slot='sheet-description'
      className={`sheet-description ${className}`.trim()}
      {...props}
    />
  )
}
