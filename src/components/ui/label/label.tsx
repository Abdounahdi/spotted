'use client'

import * as LabelPrimitive from '@radix-ui/react-label'
import type * as React from 'react'

import { cn } from '@/lib/cn'

const Label = ({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) => {
  return <LabelPrimitive.Root data-slot='label' className={cn('label', className)} {...props} />
}

export { Label }
