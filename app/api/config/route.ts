import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { getSiteConfig } from '@/lib/config'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // Get published settings
    const publishedDoc = await adminDb.collection('settings').doc('main').get()
    const published = publishedDoc.exists ? publishedDoc.data() : null

    // Get file defaults
    const fileDefaults = getSiteConfig()

    // Merge published settings over file defaults
    const config = published ? { ...fileDefaults, ...published } : fileDefaults

    // Return only the public subset of config
    const publicConfig = {
      brand: config.brand,
      business: config.business,
      hours: config.hours,
      booking: config.booking,
      menu: config.menu,
      gallery: config.gallery,
      seo: config.seo,
      social: config.social,
      legal: config.legal,
    }

    const response: ApiResponse = {
      ok: true,
      data: publicConfig,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching public config:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_ERROR',
        message: 'Failed to fetch configuration',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

