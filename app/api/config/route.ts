import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { getSiteConfig } from '@/lib/config'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // During build time, only use file defaults to avoid Firebase connection issues
    if (process.env.NODE_ENV === 'production' && !process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      const fileDefaults = getSiteConfig()
      const publicConfig = {
        brand: fileDefaults.brand,
        business: fileDefaults.business,
        hours: fileDefaults.hours,
        booking: fileDefaults.booking,
        menu: fileDefaults.menu,
        gallery: fileDefaults.gallery,
        seo: fileDefaults.seo,
        social: fileDefaults.social,
        legal: fileDefaults.legal,
      }

      const response: ApiResponse = {
        ok: true,
        data: publicConfig,
      }
      return NextResponse.json(response)
    }

    // Get published settings with timeout
    const publishedDoc = await Promise.race([
      adminDb.collection('settings').doc('main').get(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Firebase timeout')), 5000))
    ]) as any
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
    
    // Fallback to file defaults if Firebase fails
    try {
      const fileDefaults = getSiteConfig()
      const publicConfig = {
        brand: fileDefaults.brand,
        business: fileDefaults.business,
        hours: fileDefaults.hours,
        booking: fileDefaults.booking,
        menu: fileDefaults.menu,
        gallery: fileDefaults.gallery,
        seo: fileDefaults.seo,
        social: fileDefaults.social,
        legal: fileDefaults.legal,
      }

      const response: ApiResponse = {
        ok: true,
        data: publicConfig,
      }
      return NextResponse.json(response)
    } catch (fallbackError) {
      console.error('Fallback config also failed:', fallbackError)
      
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
}

