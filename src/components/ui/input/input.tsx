'use client'

import * as React from 'react'
import { Icon } from '@/components/ui/icon'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'default' | 'sm' | 'lg'
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', type, size, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const isPasswordInput = type === 'password'

    const sizeClass = size === 'sm' ? 'input-sm' : ''

    const togglePasswordVisibility = () => {
      setShowPassword(prev => !prev)
    }

    if (isPasswordInput) {
      return (
        <div className='input-wrapper'>
          <input
            type={showPassword ? 'text' : 'password'}
            className={`input ${sizeClass} ${className}`.trim()}
            ref={ref}
            {...props}
          />
          <button
            type='button'
            className='input-password-toggle'
            onClick={togglePasswordVisibility}
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <Icon name='EyeOff01' size={18} strokeWidth={2} color='currentColor' />
            ) : (
              <Icon name='Eye01' size={18} strokeWidth={2} color='currentColor' />
            )}
          </button>
        </div>
      )
    }

    return (
      <input
        type={type}
        className={`input ${sizeClass} ${className}`.trim()}
        ref={ref}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'
