import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // Get all tables from Firestore
    const tablesSnapshot = await adminDb
      .collection('tables')
      .orderBy('name')
      .get()

    const tables = tablesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))

    const response: ApiResponse = {
      ok: true,
      data: { tables },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching tables:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_TABLES_ERROR',
        message: 'Failed to fetch tables',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}