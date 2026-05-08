'use client'

import * as AvatarPrimitive from '@radix-ui/react-avatar'
import * as React from 'react'

export const Avatar = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className = '', ...props }, ref) => (
  <AvatarPrimitive.Root ref={ref} className={`avatar ${className}`.trim()} {...props} />
))
Avatar.displayName = AvatarPrimitive.Root.displayName

export const AvatarImage = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className = '', ...props }, ref) => (
  <AvatarPrimitive.Image ref={ref} className={`avatar-image ${className}`.trim()} {...props} />
))
AvatarImage.displayName = AvatarPrimitive.Image.displayName

export const AvatarFallback = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className = '', ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={`avatar-fallback ${className}`.trim()}
    {...props}
  />
))
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName
