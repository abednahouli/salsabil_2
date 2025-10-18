import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { siteConfigSchema } from '@/schemas/config'
import { ApiResponse, AuditLog } from '@/types/config'

export async function POST(request: NextRequest) {
  try {
    // Get current published settings for comparison
    const publishedDoc = await adminDb.collection('settings').doc('main').get()
    const currentPublished = publishedDoc.exists ? publishedDoc.data() : null

    // Get draft settings
    const draftDoc = await adminDb.collection('settings_draft').doc('main').get()
    if (!draftDoc.exists) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'NO_DRAFT',
          message: 'No draft settings found to publish',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    const draftSettings = draftDoc.data()
    
    // Validate the draft settings
    const validatedSettings = siteConfigSchema.parse(draftSettings)

    // Create a snapshot of current published settings
    const timestamp = Date.now().toString()
    if (currentPublished) {
      await adminDb.collection('settings_versions').doc(timestamp).set({
        settings: currentPublished,
        createdAt: new Date(),
        createdBy: {
          uid: 'admin', // TODO: Get from session
          email: 'admin@salsabil.com', // TODO: Get from session
        },
      })
    }

    // Update published settings
    await adminDb.collection('settings').doc('main').set({
      ...validatedSettings,
      publishedAt: new Date(),
      publishedBy: 'admin', // TODO: Get from session
    })

    // Create audit log entry
    const auditLog: Omit<AuditLog, 'id'> = {
      action: 'publish',
      path: '/settings/main',
      diff: {
        before: currentPublished,
        after: validatedSettings,
      },
      actor: {
        uid: 'admin', // TODO: Get from session
        email: 'admin@salsabil.com', // TODO: Get from session
      },
      at: new Date(),
    }

    await adminDb.collection('auditLogs').add(auditLog)

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Settings published successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error publishing settings:', error)
    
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
        code: 'PUBLISH_ERROR',
        message: 'Failed to publish settings',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

