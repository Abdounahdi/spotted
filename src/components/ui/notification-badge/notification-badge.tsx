interface NotificationBadgeProps {
  count?: number
  children: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
  backgroundColor?: string
}

export const NotificationBadge = ({
  count,
  children,
  className,
  size = 'md',
  backgroundColor,
}: NotificationBadgeProps) => {
  const showBadge = count && count > 0
  const sizeClass = size ? `notification-badge-${size}` : ''

  return (
    <div className={`notification-badge ${sizeClass} ${className || ''}`}>
      {children}
      {showBadge && (
        <span
          className='notification-badge-count'
          style={backgroundColor ? { backgroundColor } : undefined}
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </div>
  )
}
