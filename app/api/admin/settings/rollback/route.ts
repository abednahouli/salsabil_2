import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse, AuditLog } from '@/types/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { versionId, resetDraft = false } = body

    if (!versionId) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_VERSION_ID',
          message: 'Version ID is required for rollback',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Get the version to rollback to
    const versionDoc = await adminDb.collection('settings_versions').doc(versionId).get()
    if (!versionDoc.exists) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'VERSION_NOT_FOUND',
          message: 'Version not found',
        },
      }
      return NextResponse.json(response, { status: 404 })
    }

    const versionData = versionDoc.data()
    const settingsToRestore = versionData?.settings

    if (!settingsToRestore) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_VERSION',
          message: 'Version data is invalid',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Get current published settings for audit log
    const currentDoc = await adminDb.collection('settings').doc('main').get()
    const currentSettings = currentDoc.exists ? currentDoc.data() : null

    // Restore the settings
    await adminDb.collection('settings').doc('main').set({
      ...settingsToRestore,
      restoredAt: new Date(),
      restoredBy: 'admin', // TODO: Get from session
    })

    // Optionally reset draft
    if (resetDraft) {
      await adminDb.collection('settings_draft').doc('main').delete()
    }

    // Create audit log entry
    const auditLog: Omit<AuditLog, 'id'> = {
      action: 'rollback',
      path: '/settings/main',
      diff: {
        before: currentSettings,
        after: settingsToRestore,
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
      data: { message: 'Settings rolled back successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error rolling back settings:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'ROLLBACK_ERROR',
        message: 'Failed to rollback settings',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

