'use client'

import { parseAsInteger, parseAsString, useQueryState } from 'nuqs'

/**
 * Example hook for using nuqs in client components
 *
 * This demonstrates how to use nuqs for managing URL search params
 * in a type-safe way within client components.
 */
export function useSearchFilters() {
  // Page state synced with URL
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))

  // Search query synced with URL
  const [search, setSearch] = useQueryState('search', parseAsString.withDefault(''))

  // Category filter synced with URL
  const [category, setCategory] = useQueryState('category', parseAsString)

  // Reset all filters
  const resetFilters = () => {
    setPage(1)
    setSearch('')
    setCategory(null)
  }

  return {
    page,
    setPage,
    search,
    setSearch,
    category,
    setCategory,
    resetFilters,
  }
}
