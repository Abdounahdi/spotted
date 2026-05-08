'use client'

import { Button } from '@/components/ui/button/button'
import { Icon } from '@/components/ui/icon'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select/select'

export const TABLE_PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const
export type TablePageSize = (typeof TABLE_PAGE_SIZE_OPTIONS)[number]

export interface TablePaginationProps {
  currentPage: number
  pageSize: number
  totalPages: number
  totalItems: number
  pageSizeOptions?: readonly number[]
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

const generatePageNumbers = (currentPage: number, totalPages: number): (number | string)[] => {
  const pages: (number | string)[] = []
  const maxVisiblePages = 5

  if (totalPages <= maxVisiblePages) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
  } else {
    if (currentPage <= 3) {
      for (let i = 1; i <= 4; i++) {
        pages.push(i)
      }
      pages.push('ellipsis-end')
      pages.push(totalPages)
    } else if (currentPage >= totalPages - 2) {
      pages.push(1)
      pages.push('ellipsis-start')
      for (let i = totalPages - 3; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)
      pages.push('ellipsis-start')
      pages.push(currentPage - 1)
      pages.push(currentPage)
      pages.push(currentPage + 1)
      pages.push('ellipsis-end')
      pages.push(totalPages)
    }
  }

  return pages
}

export const TablePagination = ({
  currentPage,
  pageSize,
  totalPages,
  totalItems,
  pageSizeOptions = TABLE_PAGE_SIZE_OPTIONS,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) => {
  const canGoPrevious = currentPage > 1
  const canGoNext = currentPage < totalPages

  const handlePrevious = () => {
    if (canGoPrevious) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (canGoNext) {
      onPageChange(currentPage + 1)
    }
  }

  const handlePageSizeSelect = (value: string) => {
    onPageSizeChange(Number(value))
  }

  const pageNumbers = generatePageNumbers(currentPage, totalPages)

  const isCurrentPage = (page: number | string): boolean => {
    return page === currentPage
  }

  if (totalItems === 0) {
    return null
  }

  return (
    <div className='table-pagination'>
      <Button variant='outline' onClick={handlePrevious} disabled={!canGoPrevious}>
        <Icon name='ArrowLeft01' size={16} strokeWidth={2} color='currentColor' />
        <span>Précédent</span>
      </Button>

      <div className='table-pagination-center'>
        <div className='table-pagination-pages'>
          {pageNumbers.map(page =>
            typeof page === 'string' ? (
              <span key={page} className='table-pagination-ellipsis'>
                ...
              </span>
            ) : (
              <Button
                type='button'
                variant={isCurrentPage(page) ? 'default' : 'outline'}
                key={`page-${page}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </Button>
            )
          )}
        </div>

        <div className='table-pagination-page-size'>
          <Select value={String(pageSize)} onValueChange={handlePageSizeSelect} name='page-size'>
            <SelectTrigger id='page-size-select' className='table-pagination-page-size-select'>
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {pageSizeOptions.map(option => (
                <SelectItem key={option} value={String(option)}>
                  {option} par page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button variant='outline' onClick={handleNext} disabled={!canGoNext}>
        <span>Suivant</span>
        <Icon name='ArrowRight01' size={16} strokeWidth={2} color='currentColor' />
      </Button>
    </div>
  )
}
