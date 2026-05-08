import type { IconName } from '@/components/ui/icon/icon'

export type { IconName }

export const Icons = {
  navigation: {
    home: 'Home01Icon' as IconName,
    dashboard: 'Dashboard01Icon' as IconName,
    menu: 'Menu01Icon' as IconName,
    close: 'Cancel01Icon' as IconName,
    arrowLeft: 'ArrowLeft01Icon' as IconName,
    arrowRight: 'ArrowRight01Icon' as IconName,
    arrowUp: 'ArrowUp01Icon' as IconName,
    arrowDown: 'ArrowDown01Icon' as IconName,
  },
  actions: {
    edit: 'Edit01Icon' as IconName,
    delete: 'Delete03Icon' as IconName,
    save: 'Tick01Icon' as IconName,
    cancel: 'Cancel01Icon' as IconName,
    add: 'Add01Icon' as IconName,
    remove: 'Remove01Icon' as IconName,
    search: 'Search01Icon' as IconName,
    filter: 'Filter01Icon' as IconName,
    settings: 'Settings01Icon' as IconName,
    refresh: 'Refresh01Icon' as IconName,
    download: 'Download01Icon' as IconName,
    upload: 'Upload01Icon' as IconName,
  },
  user: {
    user: 'User01Icon' as IconName,
    users: 'UserGroupIcon' as IconName,
    profile: 'UserCircle01Icon' as IconName,
    login: 'Login01Icon' as IconName,
    logout: 'Logout01Icon' as IconName,
    add: 'UserAdd01Icon' as IconName,
  },
  communication: {
    mail: 'Mail01Icon' as IconName,
    message: 'Message01Icon' as IconName,
    notification: 'Notification01Icon' as IconName,
    chat: 'Chat01Icon' as IconName,
    help: 'HelpCircleIcon' as IconName,
    feedback: 'Comment01Icon' as IconName,
  },
  status: {
    success: 'CheckmarkCircle01Icon' as IconName,
    error: 'AlertCircle01Icon' as IconName,
    warning: 'WarningCircle01Icon' as IconName,
    info: 'InformationCircle01Icon' as IconName,
    loading: 'Loading01Icon' as IconName,
  },
  file: {
    file: 'File01Icon' as IconName,
    folder: 'Folder01Icon' as IconName,
    document: 'Document01Icon' as IconName,
    image: 'Image01Icon' as IconName,
  },
  ui: {
    calendar: 'Calendar01Icon' as IconName,
    clock: 'Clock01Icon' as IconName,
    eye: 'ViewIcon' as IconName,
    eyeOff: 'ViewOffSlashIcon' as IconName,
    lock: 'Lock01Icon' as IconName,
    unlock: 'Unlock01Icon' as IconName,
    star: 'Star01Icon' as IconName,
    heart: 'FavouriteIcon' as IconName,
    share: 'Share01Icon' as IconName,
    link: 'Link01Icon' as IconName,
    check: 'Tick02Icon' as IconName,
    chevronRight: 'ArrowRight01Icon' as IconName,
    dot: 'CircleIcon' as IconName,
    x: 'Cancel01Icon' as IconName,
    viewVertical: 'Menu01Icon' as IconName,
    dollarCircle: 'DollarCircleIcon' as IconName,
    sun: 'Sun03Icon' as IconName,
    moon: 'Moon01Icon' as IconName,
    computer: 'ComputerIcon' as IconName,
    notification: 'InboxIcon' as IconName,
    cart: 'ShoppingCart01Icon' as IconName,
  },
} as const

export const getIconByCategory = (
  category: keyof typeof Icons,
  name: string
): IconName | undefined => {
  const categoryIcons = Icons[category]
  if (categoryIcons && name in categoryIcons) {
    return categoryIcons[name as keyof typeof categoryIcons]
  }
  return undefined
}

export const searchIcons = (query: string, icons: IconName[]): IconName[] => {
  const lowerQuery = query.toLowerCase()
  return icons.filter(icon => icon.toLowerCase().includes(lowerQuery))
}

export const iconSizes = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
  xxl: 48,
} as const

export type IconSize = keyof typeof iconSizes

export const getIconSize = (size: IconSize): number => {
  return iconSizes[size]
}
