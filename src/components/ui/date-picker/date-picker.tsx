'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button/button'
import { Calendar } from '@/components/ui/calendar/calendar'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field/field'
import { Icon } from '@/components/ui/icon'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover/popover'

interface DatePickerProps {
  className?: string
  value?: Date
  onChange?: (date: Date | undefined) => void
  disabled?: boolean
  label?: string
  error?: string
}

export const DatePicker = ({
  className,
  value,
  onChange,
  disabled,
  label = 'Date de naissance',
  error,
}: DatePickerProps) => {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(value)

  React.useEffect(() => {
    setDate(value)
  }, [value])

  const handleSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate)
    onChange?.(selectedDate)
    setOpen(false)
  }

  return (
    <Field className={`date-picker ${className || ''}`}>
      <FieldLabel htmlFor='date'>{label}</FieldLabel>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant='outline' id='date' className='date-picker-button' disabled={disabled}>
            {date ? (
              date.toLocaleDateString()
            ) : (
              <span className='placeholder'>Sélectionner une date</span>
            )}

            <Icon name='ArrowDown01' size={16} strokeWidth={2} color='currentColor' />
          </Button>
        </PopoverTrigger>

        <PopoverContent className='date-picker-popover-content' align='start'>
          <Calendar
            mode='single'
            selected={date}
            captionLayout='dropdown'
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>

      {error && <FieldDescription variant='destructive'>{error}</FieldDescription>}
    </Field>
  )
}
