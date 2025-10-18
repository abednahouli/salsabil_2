import { siteConfigSchema } from '../../schemas/config'

describe('Config Schema', () => {
  const validConfig = {
    brand: {
      name: 'Test Restaurant',
      tagline: 'Great Food',
      logoAlt: 'Logo',
      colors: {
        primary: '#FF0000',
        secondary: '#00FF00',
        accent: '#0000FF',
        background: '#FFFFFF',
        foreground: '#000000'
      },
      fonts: {
        heading: 'Arial',
        body: 'Arial'
      },
      hero: {
        title: 'Welcome',
        subtitle: 'Great food here',
        imagePath: 'https://example.com/image.jpg'
      }
    },
    business: {
      cuisine: ['Italian'],
      phone: '+1234567890',
      email: 'test@example.com',
      address: {
        street: '123 Main St',
        city: 'City',
        postalCode: '12345',
        country: 'Country'
      },
      timezone: 'UTC',
      currency: 'USD',
      googleMapsUrl: 'https://maps.google.com'
    },
    hours: {
      slotMinutes: 30,
      defaultDurationMinutes: 90,
      bookingHorizonDays: 30,
      minPartySize: 1,
      maxPartySize: 10,
      week: {
        monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        saturday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
        sunday: { isOpen: false }
      },
      closedDates: []
    },
    booking: {
      allowJoinTables: true,
      requirePhone: false,
      consentLabel: 'I agree',
      emailTemplates: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        cancelled: 'Cancelled',
        adminNotification: 'Admin'
      }
    },
    menu: {
      sections: []
    },
    gallery: {
      images: []
    },
    seo: {
      title: 'Test',
      description: 'Test description',
      keywords: ['test'],
      ogImage: 'https://example.com/og.jpg'
    },
    social: {},
    legal: {},
    features: {
      newsletterStorage: 'local',
      turnstileEnabled: false,
      rateLimitTokens: 60
    }
  }

  it('should validate a correct config', () => {
    expect(() => siteConfigSchema.parse(validConfig)).not.toThrow()
  })

  it('should reject invalid email', () => {
    const invalidConfig = {
      ...validConfig,
      business: {
        ...validConfig.business,
        email: 'invalid-email'
      }
    }
    
    expect(() => siteConfigSchema.parse(invalidConfig)).toThrow()
  })

  it('should reject invalid color format', () => {
    const invalidConfig = {
      ...validConfig,
      brand: {
        ...validConfig.brand,
        colors: {
          ...validConfig.brand.colors,
          primary: 'red' // Should be hex format
        }
      }
    }
    
    expect(() => siteConfigSchema.parse(invalidConfig)).toThrow()
  })

  it('should reject invalid party size range', () => {
    const invalidConfig = {
      ...validConfig,
      hours: {
        ...validConfig.hours,
        minPartySize: 5,
        maxPartySize: 2 // Max should be greater than min
      }
    }
    
    expect(() => siteConfigSchema.parse(invalidConfig)).toThrow()
  })
})

