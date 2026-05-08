import * as React from 'react'
import { Icon } from '@/components/ui/icon'

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className = '', ...props }, ref) => {
    return <div className={`field ${className}`.trim()} ref={ref} {...props} />
  }
)

Field.displayName = 'Field'

export interface FieldGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

export const FieldGroup = React.forwardRef<HTMLDivElement, FieldGroupProps>(
  ({ className = '', ...props }, ref) => {
    return <div className={`field-group ${className}`.trim()} ref={ref} {...props} />
  }
)

FieldGroup.displayName = 'FieldGroup'

export interface FieldGroupRowProps extends React.HTMLAttributes<HTMLDivElement> {
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'stretch' | 'baseline' | 'space-between'
}

export const FieldGroupRow = React.forwardRef<HTMLDivElement, FieldGroupRowProps>(
  ({ className = '', justifyContent = 'center', ...props }, ref) => {
    return (
      <div
        className={`field-group-row ${className}`.trim()}
        ref={ref}
        {...props}
        style={{ '--justify-content': justifyContent } as React.CSSProperties}
      />
    )
  }
)

FieldGroupRow.displayName = 'FieldGroupRow'

export interface FieldLabelProps extends React.ComponentPropsWithoutRef<'label'> {}

export const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(
  ({ className = '', ...props }, ref) => {
    // biome-ignore lint/a11y/noLabelWithoutControl: Label is associated with input via htmlFor prop passed by consumer
    return <label className={`field-label ${className}`.trim()} ref={ref} {...props} />
  }
)

FieldLabel.displayName = 'FieldLabel'

export interface FieldDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: 'destructive'
}

export const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  ({ className = '', variant, children, ...props }, ref) => {
    return (
      <p
        className={`field-description ${variant === 'destructive' ? 'destructive' : ''} ${className}`.trim()}
        ref={ref}
        {...props}
      >
        {variant === 'destructive' && (
          <Icon name='Warning01' color='currentColor' size={14} strokeWidth={2} />
        )}
        {children}
      </p>
    )
  }
)

FieldDescription.displayName = 'FieldDescription'

export interface FieldSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  noGap?: boolean
}

export const FieldSeparator = React.forwardRef<HTMLDivElement, FieldSeparatorProps>(
  ({ className = '', children, noGap = false, ...props }, ref) => {
    return (
      <div
        className={`field-separator ${className} ${noGap ? 'no-gap' : ''}`.trim()}
        ref={ref}
        {...props}
      >
        <div className='field-separator-line' />
        {children && <span className='field-separator-text'>{children}</span>}
        <div className='field-separator-line' />
      </div>
    )
  }
)

FieldSeparator.displayName = 'FieldSeparator'
