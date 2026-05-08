'use client'

import React from 'react'

export function useHeader() {
  const [isSearchDialogOpen, setIsSearchDialogOpen] = React.useState<boolean | undefined>(undefined)

  const handleToggleSearchDialog = (open: boolean) => {
    setIsSearchDialogOpen(open)
  }

  return {
    isSearchDialogOpen,
    handleToggleSearchDialog,
  }
}
