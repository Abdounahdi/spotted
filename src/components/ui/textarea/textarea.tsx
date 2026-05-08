import type * as React from 'react'

import { cn } from '@/lib/cn'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return <textarea data-slot='textarea' className={cn('textarea', className)} {...props} />
}

export { Textarea }
