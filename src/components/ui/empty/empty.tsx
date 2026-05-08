import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

function Empty({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot='empty' className={cn('empty', className)} {...props} />
}

function EmptyHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot='empty-header' className={cn('empty-header', className)} {...props} />
}

const emptyMediaVariants = cva('empty-media', {
  variants: {
    variant: {
      default: 'empty-media-default',
      icon: 'empty-media-icon',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function EmptyMedia({
  className,
  variant = 'default',
  ...props
}: ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot='empty-icon'
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot='empty-title' className={cn('empty-title', className)} {...props} />
}

function EmptyDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <div data-slot='empty-description' className={cn('empty-description', className)} {...props} />
  )
}

function EmptyContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot='empty-content' className={cn('empty-content', className)} {...props} />
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia }
