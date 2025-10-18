import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { getSiteConfig } from '@/lib/config'
import { siteConfigSchema } from '@/schemas/config'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // Get published settings
    const publishedDoc = await adminDb.collection('settings').doc('main').get()
    const published = publishedDoc.exists ? publishedDoc.data() : null

    // Get draft settings
    const draftDoc = await adminDb.collection('settings_draft').doc('main').get()
    const draft = draftDoc.exists ? draftDoc.data() : null

    // Get merged settings (draft overrides published, published overrides file defaults)
    const fileDefaults = getSiteConfig()
    const publishedSettings = published ? { ...fileDefaults, ...published } : fileDefaults
    const mergedSettings = draft ? { ...publishedSettings, ...draft } : publishedSettings

    const response: ApiResponse = {
      ok: true,
      data: {
        draft,
        published: publishedSettings,
        merged: mergedSettings,
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching settings:', error)
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_ERROR',
        message: 'Failed to fetch settings',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

