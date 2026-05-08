'use client'

import * as SelectPrimitive from '@radix-ui/react-select'
import * as React from 'react'
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { Icon } from '@/components/ui/icon'
import { cn } from '@/lib/cn'

type SelectSearchContextType = {
  searchQuery: string
  setSearchQuery: (query: string) => void
  registerItem: (value: string, textContent: string) => void
  isItemVisible: (value: string) => boolean
  isSearchFocused: boolean
}

const SelectSearchContext = createContext<SelectSearchContextType | null>(null)

const useSelectSearchContext = () => {
  return useContext(SelectSearchContext)
}

export const Select = SelectPrimitive.Root

export const SelectGroup = SelectPrimitive.Group

export const SelectValue = SelectPrimitive.Value

export const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    size?: 'sm' | 'default'
  }
>(({ className, size = 'default', children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    data-size={size}
    className={cn('select-trigger', className)}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <Icon
        name='ArrowDown01'
        className='select-trigger-icon'
        strokeWidth={2}
        color='currentColor'
      />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

export const SelectScrollUpButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('select-scroll-button', className)}
    {...props}
  >
    <Icon
      name='ArrowUp01'
      className='select-scroll-button-icon'
      strokeWidth={2}
      color='currentColor'
    />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

export const SelectScrollDownButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('select-scroll-button', className)}
    {...props}
  >
    <Icon
      name='ArrowDown01'
      className='select-scroll-button-icon'
      strokeWidth={2}
      color='currentColor'
    />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName

type SelectSearchProps = {
  placeholder?: string
  emptyMessage?: string
}

export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
    withSearch?: boolean | SelectSearchProps
  }
>(
  (
    { className, children, position = 'popper', align = 'center', withSearch = false, ...props },
    ref
  ) => {
    const [searchQuery, setSearchQuery] = useState('')
    const [itemsMap, setItemsMap] = useState<Map<string, string>>(new Map())
    const [isSearchFocused, setIsSearchFocused] = useState(false)

    const registerItem = useCallback((value: string, textContent: string) => {
      setItemsMap(prev => {
        if (prev.get(value) === textContent) return prev
        return new Map(prev).set(value, textContent)
      })
    }, [])

    const isItemVisible = useCallback(
      (value: string) => {
        if (!searchQuery) return true
        const textContent = itemsMap.get(value)
        if (!textContent) return true
        return textContent.toLowerCase().includes(searchQuery.toLowerCase())
      },
      [searchQuery, itemsMap]
    )

    const contextValue = useMemo(
      () => ({
        searchQuery,
        setSearchQuery,
        registerItem,
        isItemVisible,
        isSearchFocused,
      }),
      [searchQuery, registerItem, isItemVisible, isSearchFocused]
    )

    const hasSearch = Boolean(withSearch)
    const searchPlaceholder =
      typeof withSearch === 'object' ? withSearch.placeholder : 'Rechercher...'
    const emptyMessage = typeof withSearch === 'object' ? withSearch.emptyMessage : 'Aucun résultat'

    const visibleItemsCount = useMemo(() => {
      if (!searchQuery) return -1
      let count = 0
      itemsMap.forEach((_, value) => {
        if (isItemVisible(value)) count++
      })
      return count
    }, [searchQuery, itemsMap, isItemVisible])

    const inputRef = React.useRef<HTMLInputElement>(null)

    return (
      <SelectSearchContext.Provider value={contextValue}>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            ref={ref}
            className={cn(
              'select-content',
              position === 'popper' && 'select-content-popper',
              className
            )}
            position={position}
            align={align}
            onCloseAutoFocus={e => {
              e.preventDefault()
              setSearchQuery('')
            }}
            {...props}
          >
            {hasSearch && (
              <div
                className='select-search-wrapper'
                onPointerDown={e => {
                  e.stopPropagation()
                }}
              >
                <Icon name='Search01' size={16} strokeWidth={2} color='var(--muted-foreground)' />
                <input
                  ref={inputRef}
                  className='select-search-input'
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  onKeyDown={e => {
                    if (e.key !== 'Escape') {
                      e.stopPropagation()
                    }
                  }}
                />
              </div>
            )}

            <SelectScrollUpButton />

            <SelectPrimitive.Viewport
              className={cn('select-viewport', position === 'popper' && 'select-viewport-popper')}
              onPointerMove={() => {
                if (hasSearch && inputRef.current && document.activeElement === inputRef.current) {
                  inputRef.current.focus()
                }
              }}
            >
              {children}
              {hasSearch && visibleItemsCount === 0 && (
                <div className='select-empty'>{emptyMessage}</div>
              )}
            </SelectPrimitive.Viewport>
            <SelectScrollDownButton />
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectSearchContext.Provider>
    )
  }
)
SelectContent.displayName = SelectPrimitive.Content.displayName

export const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn('select-label', className)} {...props} />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

export const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    searchValue?: string
  }
>(({ className, children, searchValue, ...props }, ref) => {
  const searchContext = useSelectSearchContext()

  const textContent = typeof children === 'string' ? children : (searchValue ?? props.value)

  React.useEffect(() => {
    if (searchContext) {
      searchContext.registerItem(props.value, textContent)
    }
  }, [props.value, textContent, searchContext])

  const isVisible = searchContext ? searchContext.isItemVisible(props.value) : true

  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn('select-item', className)}
      data-hidden={!isVisible}
      onPointerMove={e => {
        if (searchContext?.isSearchFocused) {
          e.preventDefault()
        }
      }}
      onFocus={e => {
        if (searchContext?.isSearchFocused) {
          e.preventDefault()
        }
      }}
      {...props}
    >
      <SelectPrimitive.ItemText className='select-item-text'>{children}</SelectPrimitive.ItemText>
      <span className='select-item-indicator'>
        <SelectPrimitive.ItemIndicator>
          <Icon
            name='Tick01'
            className='select-item-indicator-icon'
            strokeWidth={2}
            color='currentColor'
          />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  )
})
SelectItem.displayName = SelectPrimitive.Item.displayName

export const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} className={cn('select-separator', className)} {...props} />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName
