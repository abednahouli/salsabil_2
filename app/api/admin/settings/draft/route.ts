import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { siteConfigSchema } from '@/schemas/config'
import { ApiResponse } from '@/types/config'

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the settings against the schema
    const validatedSettings = siteConfigSchema.parse(body)
    
    // Save to draft collection
    await adminDb.collection('settings_draft').doc('main').set({
      ...validatedSettings,
      updatedAt: new Date(),
      updatedBy: 'admin', // TODO: Get from session
    })

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Draft settings saved successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error saving draft settings:', error)
    
    if (error instanceof Error && error.name === 'ZodError') {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid settings data',
          issues: JSON.parse(error.message),
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'SAVE_ERROR',
        message: 'Failed to save draft settings',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

