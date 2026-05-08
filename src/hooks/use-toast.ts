'use client'

import { toast as sonnerToast } from 'sonner'

type ToastType = 'success' | 'error' | 'warning' | 'info' | 'default'

type ToasterPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

interface ToastOptions {
  description?: string
  duration?: number
  position?: ToasterPosition
  action?: {
    label: string
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void
  }
  cancel?: {
    label: string
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  }
}

export const useToast = () => {
  const toast = (message: string, type: ToastType = 'default', options?: ToastOptions) => {
    const toastOptions = {
      description: options?.description,
      duration: options?.duration || 4000,
      position: options?.position,
      action: options?.action
        ? {
            label: options.action.label,
            onClick: options.action.onClick,
          }
        : undefined,
      cancel: options?.cancel
        ? {
            label: options.cancel.label,
            onClick: options.cancel.onClick || (() => {}),
          }
        : undefined,
    }

    switch (type) {
      case 'success':
        return sonnerToast.success(message, toastOptions)
      case 'error':
        return sonnerToast.error(message, toastOptions)
      case 'warning':
        return sonnerToast.warning(message, toastOptions)
      case 'info':
        return sonnerToast.info(message, toastOptions)
      default:
        return sonnerToast(message, toastOptions)
    }
  }

  const success = (message: string, options?: ToastOptions) => {
    return toast(message, 'success', options)
  }

  const error = (message: string, options?: ToastOptions) => {
    return toast(message, 'error', options)
  }

  const warning = (message: string, options?: ToastOptions) => {
    return toast(message, 'warning', options)
  }

  const info = (message: string, options?: ToastOptions) => {
    return toast(message, 'info', options)
  }

  const promise = <T>(
    promise: Promise<T>,
    messages: {
      loading: string
      success: string | ((data: T) => string)
      error: string | ((error: Error) => string)
    }
  ) => {
    return sonnerToast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    })
  }

  const dismiss = (toastId?: string | number) => {
    sonnerToast.dismiss(toastId)
  }

  return {
    toast,
    success,
    error,
    warning,
    info,
    promise,
    dismiss,
  }
}
