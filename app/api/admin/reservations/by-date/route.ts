import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    if (!startDate || !endDate) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_DATE_RANGE',
          message: 'startDate and endDate parameters are required',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Get reservations within date range
    const reservationsSnapshot = await adminDb
      .collection('reservations')
      .where('date', '>=', startDate)
      .where('date', '<=', endDate)
      .orderBy('date')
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
    console.error('Error fetching reservations by date:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_RESERVATIONS_BY_DATE_ERROR',
        message: 'Failed to fetch reservations by date',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}
