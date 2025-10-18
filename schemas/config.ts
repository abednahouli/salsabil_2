import { z } from 'zod'

const dayScheduleSchema = z.object({
  isOpen: z.boolean(),
  openTime: z.string().optional(),
  closeTime: z.string().optional(),
})

const hoursConfigSchema = z.object({
  slotMinutes: z.number().min(15).max(120),
  defaultDurationMinutes: z.number().min(30).max(300),
  bookingHorizonDays: z.number().min(1).max(90),
  minPartySize: z.number().min(1).max(20),
  maxPartySize: z.number().min(1).max(50),
  week: z.object({
    monday: dayScheduleSchema,
    tuesday: dayScheduleSchema,
    wednesday: dayScheduleSchema,
    thursday: dayScheduleSchema,
    friday: dayScheduleSchema,
    saturday: dayScheduleSchema,
    sunday: dayScheduleSchema,
  }),
  closedDates: z.array(z.string()),
})

const brandConfigSchema = z.object({
  name: z.string().min(1).max(100),
  tagline: z.string().min(1).max(200),
  logoAlt: z.string().min(1).max(100),
  colors: z.object({
    primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    background: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    foreground: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  }),
  fonts: z.object({
    heading: z.string().min(1),
    body: z.string().min(1),
  }),
  hero: z.object({
    title: z.string().min(1).max(200),
    subtitle: z.string().min(1).max(300),
    imagePath: z.string().min(1),
  }),
})

const businessConfigSchema = z.object({
  cuisine: z.array(z.string()).min(1),
  phone: z.string().min(1).max(20),
  email: z.string().email(),
  address: z.object({
    street: z.string().min(1).max(200),
    city: z.string().min(1).max(100),
    postalCode: z.string().min(1).max(20),
    country: z.string().min(1).max(100),
  }),
  timezone: z.string().min(1),
  currency: z.string().min(1).max(10),
  googleMapsUrl: z.string().url(),
})

const bookingConfigSchema = z.object({
  allowJoinTables: z.boolean(),
  requirePhone: z.boolean(),
  consentLabel: z.string().min(1).max(500),
  emailTemplates: z.object({
    pending: z.string().min(1).max(200),
    confirmed: z.string().min(1).max(200),
    cancelled: z.string().min(1).max(200),
    adminNotification: z.string().min(1).max(200),
  }),
})

const menuItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  price: z.number().min(0),
  image: z.string().url().optional(),
  isVegetarian: z.boolean(),
  isVegan: z.boolean(),
  isGlutenFree: z.boolean(),
  isSpicy: z.boolean(),
})

const menuSectionSchema = z.object({
  id: z.string(),
  title: z.string().min(1).max(100),
  items: z.array(menuItemSchema),
})

const menuConfigSchema = z.object({
  sections: z.array(menuSectionSchema),
})

const galleryImageSchema = z.object({
  id: z.string(),
  src: z.string().url(),
  alt: z.string().min(1).max(200),
  caption: z.string().optional(),
})

const galleryConfigSchema = z.object({
  images: z.array(galleryImageSchema),
})

const seoConfigSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(500),
  keywords: z.array(z.string()),
  ogImage: z.string().url(),
})

const socialConfigSchema = z.object({
  facebook: z.string().url().optional(),
  instagram: z.string().url().optional(),
  twitter: z.string().url().optional(),
  tiktok: z.string().url().optional(),
})

const legalConfigSchema = z.object({
  privacyPolicy: z.string().url().optional(),
  termsOfService: z.string().url().optional(),
  imprint: z.string().url().optional(),
})

const featureConfigSchema = z.object({
  newsletterStorage: z.enum(['local', 'firestore']),
  turnstileEnabled: z.boolean(),
  rateLimitTokens: z.number().min(1).max(1000),
})

export const siteConfigSchema = z.object({
  brand: brandConfigSchema,
  business: businessConfigSchema,
  hours: hoursConfigSchema,
  booking: bookingConfigSchema,
  menu: menuConfigSchema,
  gallery: galleryConfigSchema,
  seo: seoConfigSchema,
  social: socialConfigSchema,
  legal: legalConfigSchema,
  features: featureConfigSchema,
})

export type SiteConfig = z.infer<typeof siteConfigSchema>

