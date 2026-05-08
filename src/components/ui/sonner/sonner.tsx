'use client'

import { Toaster as Sonner } from 'sonner'

type ToasterPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

interface ToasterProps {
  position?: ToasterPosition
  closeButton?: boolean
}

export const Toaster = ({ position = 'bottom-right', closeButton = true }: ToasterProps = {}) => {
  return (
    <Sonner
      position={position}
      className='toaster'
      richColors
      closeButton={closeButton}
      toastOptions={{
        unstyled: false,
        classNames: {
          toast: 'toaster-toast',
          description: 'toaster-toast-description',
          actionButton: 'toaster-toast-action-button',
          cancelButton: 'toaster-toast-cancel-button',
          success: 'toaster-toast-success',
          error: 'toaster-toast-error',
          warning: 'toaster-toast-warning',
          info: 'toaster-toast-info',
        },
      }}
    />
  )
}
