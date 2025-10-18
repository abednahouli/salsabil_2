import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse, SettingsVersion } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    // Get versions ordered by creation date (newest first)
    const versionsSnapshot = await adminDb
      .collection('settings_versions')
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .offset(offset)
      .get()

    const versions: SettingsVersion[] = []
    versionsSnapshot.forEach((doc) => {
      const data = doc.data()
      versions.push({
        id: doc.id,
        settings: data.settings,
        createdAt: data.createdAt.toDate(),
        createdBy: data.createdBy,
      })
    })

    const response: ApiResponse = {
      ok: true,
      data: {
        versions,
        pagination: {
          limit,
          offset,
          hasMore: versions.length === limit,
        },
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching settings versions:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_ERROR',
        message: 'Failed to fetch settings versions',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

