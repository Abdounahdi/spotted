'use client'

import { NuqsAdapter } from 'nuqs/adapters/next/app'
import type { ReactNode } from 'react'

interface ProvidersProps {
  children: ReactNode
}

export function NuqsProvider({ children }: ProvidersProps) {
  return <NuqsAdapter>{children}</NuqsAdapter>
}
