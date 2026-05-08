'use client'

import * as HugeIcons from 'hugeicons-react'
import type { ComponentType } from 'react'
import { forwardRef } from 'react'

interface IconBaseProps {
  size?: string | number
  color?: string
  strokeWidth?: string | number
  className?: string
}

interface IconProps extends IconBaseProps {
  name: keyof typeof HugeIcons
}

export const Icon = forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 16, color = 'currentColor', strokeWidth = 2, className }, _ref) => {
    const IconComponent = HugeIcons[name] as ComponentType<IconBaseProps> | undefined

    if (!IconComponent) {
      return null
    }

    return (
      <IconComponent size={size} color={color} strokeWidth={strokeWidth} className={className} />
    )
  }
)

Icon.displayName = 'Icon'

export type IconName = keyof typeof HugeIcons

export const iconNames = Object.keys(HugeIcons) as IconName[]

export const isValidIconName = (name: string): name is IconName => {
  return name in HugeIcons
}
