import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // Get all reservations from Firestore
    const reservationsSnapshot = await adminDb
      .collection('reservations')
      .orderBy('createdAt', 'desc')
      .get()

    const reservations = reservationsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))

    const response: ApiResponse = {
      ok: true,
      data: { reservations },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching reservations:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_RESERVATIONS_ERROR',
        message: 'Failed to fetch reservations',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}
