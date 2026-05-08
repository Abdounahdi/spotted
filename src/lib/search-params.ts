import {
  createSearchParamsCache,
  parseAsArrayOf,
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
} from 'nuqs/server'

/**
 * nuqs - URL Search Params Management
 *
 * This file sets up nuqs for type-safe URL search params management.
 * Use these parsers for consistent URL state across your application.
 */

// Define sort order options
const sortOrders = ['asc', 'desc'] as const

// Define common search params parsers
export const searchParamsParsers = {
  // Pagination
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),

  // Search & Filtering
  search: parseAsString.withDefault(''),
  category: parseAsString,
  tags: parseAsArrayOf(parseAsString),

  // Sorting
  sortBy: parseAsString.withDefault('createdAt'),
  sortOrder: parseAsStringLiteral(sortOrders).withDefault('desc'),

  // Filters
  isActive: parseAsBoolean.withDefault(true),
  minPrice: parseAsInteger,
  maxPrice: parseAsInteger,
}

// Create a cached search params parser for server components
export const searchParamsCache = createSearchParamsCache(searchParamsParsers)

// Type for the parsed search params
export type SearchParams = ReturnType<typeof searchParamsCache.parse>
