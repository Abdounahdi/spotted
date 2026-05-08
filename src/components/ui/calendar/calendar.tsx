'use client'

import * as React from 'react'
import {
  type DayButton,
  DayPicker,
  type DayPickerProps,
  getDefaultClassNames,
} from 'react-day-picker'
import { Button } from '@/components/ui/button/button'
import { Icon } from '@/components/ui/icon'
import { cn } from '@/lib/cn'

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'ghost',
  formatters,
  components,
  ...props
}: DayPickerProps & {
  buttonVariant?: React.ComponentProps<typeof Button>['variant']
}) {
  const defaultClassNames = getDefaultClassNames()
  const currentYear = new Date().getFullYear()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('calendar', className)}
      captionLayout={captionLayout}
      startMonth={new Date(2000, 0, 1)}
      endMonth={new Date(currentYear + 1, 11, 31)}
      mode='single'
      formatters={{
        formatMonthDropdown: date => date.toLocaleString('default', { month: 'short' }),
        ...formatters,
      }}
      classNames={{
        root: cn('calendar-root', defaultClassNames.root),
        months: cn('calendar-months', defaultClassNames.months),
        month: cn('calendar-month', defaultClassNames.month),
        nav: cn('calendar-nav', defaultClassNames.nav),
        button_previous: cn(
          'calendar-button-previous button button-ghost',
          defaultClassNames.button_previous
        ),
        button_next: cn('calendar-button-next button button-ghost', defaultClassNames.button_next),
        month_caption: cn('calendar-month-caption', defaultClassNames.month_caption),
        dropdowns: cn('calendar-dropdowns', defaultClassNames.dropdowns),
        dropdown_root: cn('calendar-dropdown-root', defaultClassNames.dropdown_root),
        dropdown: cn('calendar-dropdown', defaultClassNames.dropdown),
        caption_label: cn(
          'calendar-caption-label',
          captionLayout === 'label' ? '' : 'calendar-caption-label-dropdown',
          defaultClassNames.caption_label
        ),
        table: 'calendar-table',
        weekdays: cn('calendar-weekdays', defaultClassNames.weekdays),
        weekday: cn('calendar-weekday', defaultClassNames.weekday),
        week: cn('calendar-week', defaultClassNames.week),
        week_number_header: cn('calendar-week-number-header', defaultClassNames.week_number_header),
        week_number: cn('calendar-week-number', defaultClassNames.week_number),
        day: cn(
          'calendar-day',
          props.showWeekNumber ? 'calendar-day-with-week-number' : '',
          defaultClassNames.day
        ),
        range_start: cn('calendar-range-start', defaultClassNames.range_start),
        range_middle: cn('calendar-range-middle', defaultClassNames.range_middle),
        range_end: cn('calendar-range-end', defaultClassNames.range_end),
        today: cn('calendar-today', defaultClassNames.today),
        outside: cn('calendar-outside', defaultClassNames.outside),
        disabled: cn('calendar-disabled', defaultClassNames.disabled),
        hidden: cn('calendar-hidden', defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return <div data-slot='calendar' ref={rootRef} className={cn(className)} {...props} />
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === 'left') {
            return (
              <Icon
                name='ArrowLeft01'
                size={16}
                strokeWidth={2}
                color='currentColor'
                className={className}
                {...props}
              />
            )
          }

          if (orientation === 'right') {
            return (
              <Icon
                name='ArrowRight01'
                size={16}
                strokeWidth={2}
                color='currentColor'
                className={className}
                {...props}
              />
            )
          }

          if (orientation === 'up') {
            return (
              <Icon
                name='ArrowUp01'
                size={16}
                strokeWidth={2}
                color='currentColor'
                className={className}
                {...props}
              />
            )
          }

          if (orientation === 'down') {
            return (
              <Icon
                name='ArrowDown01'
                size={16}
                strokeWidth={2}
                color='currentColor'
                className={className}
                {...props}
              />
            )
          }

          // Default to right arrow if orientation is undefined or unrecognized
          return (
            <Icon
              name='ArrowRight01'
              size={16}
              strokeWidth={2}
              color='currentColor'
              className={className}
              {...props}
            />
          )
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className='calendar-week-number-cell'>{children}</div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant='ghost'
      size='icon'
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn('calendar-day-button', className)}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
