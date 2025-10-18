export interface SiteConfig {
  brand: BrandConfig
  business: BusinessConfig
  hours: HoursConfig
  booking: BookingConfig
  menu: MenuConfig
  gallery: GalleryConfig
  seo: SeoConfig
  social: SocialConfig
  legal: LegalConfig
  features: FeatureConfig
}

export interface BrandConfig {
  name: string
  tagline: string
  logoAlt: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    foreground: string
  }
  fonts: {
    heading: string
    body: string
  }
  hero: {
    title: string
    subtitle: string
    imagePath: string
  }
}

export interface BusinessConfig {
  cuisine: string[]
  phone: string
  email: string
  address: {
    street: string
    city: string
    postalCode: string
    country: string
  }
  timezone: string
  currency: string
  googleMapsUrl: string
}

export interface HoursConfig {
  slotMinutes: number
  defaultDurationMinutes: number
  bookingHorizonDays: number
  minPartySize: number
  maxPartySize: number
  week: {
    monday: DaySchedule
    tuesday: DaySchedule
    wednesday: DaySchedule
    thursday: DaySchedule
    friday: DaySchedule
    saturday: DaySchedule
    sunday: DaySchedule
  }
  closedDates: string[]
}

export interface DaySchedule {
  isOpen: boolean
  openTime?: string
  closeTime?: string
}

export interface BookingConfig {
  allowJoinTables: boolean
  requirePhone: boolean
  consentLabel: string
  emailTemplates: {
    pending: string
    confirmed: string
    cancelled: string
    adminNotification: string
  }
}

export interface MenuConfig {
  sections: MenuSection[]
}

export interface MenuSection {
  id: string
  title: string
  items: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image?: string
  isVegetarian: boolean
  isVegan: boolean
  isGlutenFree: boolean
  isSpicy: boolean
}

export interface GalleryConfig {
  images: GalleryImage[]
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption?: string
}

export interface SeoConfig {
  title: string
  description: string
  keywords: string[]
  ogImage: string
}

export interface SocialConfig {
  facebook?: string
  instagram?: string
  twitter?: string
  tiktok?: string
}

export interface LegalConfig {
  privacyPolicy?: string
  termsOfService?: string
  imprint?: string
}

export interface FeatureConfig {
  newsletterStorage: 'local' | 'firestore'
  turnstileEnabled: boolean
  rateLimitTokens: number
}

export interface Table {
  id: string
  name: string
  capacity: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Blackout {
  id: string
  title: string
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  reason: string
  createdAt: Date
  updatedAt: Date
}

export interface Reservation {
  id: string
  code: string
  customerName: string
  customerEmail: string
  customerPhone?: string
  partySize: number
  date: string
  time: string
  duration: number
  tableId?: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'no-show'
  specialRequests?: string
  createdAt: Date
  updatedAt: Date
  confirmedAt?: Date
  cancelledAt?: Date
}

export interface AdminUser {
  uid: string
  email: string
  role: 'admin'
  createdAt: Date
  updatedAt: Date
}

export interface AuditLog {
  id: string
  action: 'publish' | 'rollback' | 'import' | 'update'
  path: string
  diff: {
    before: any
    after: any
  }
  actor: {
    uid: string
    email: string
  }
  at: Date
}

export interface SettingsVersion {
  id: string
  settings: SiteConfig
  createdAt: Date
  createdBy: {
    uid: string
    email: string
  }
}

export interface ApiResponse<T = any> {
  ok: boolean
  data?: T
  error?: {
    code: string
    message: string
    issues?: any[]
  }
}

