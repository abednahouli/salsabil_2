import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse, Reservation } from '@/types/config'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params

    // Find reservation by code
    const reservationsSnapshot = await adminDb
      .collection('reservations')
      .where('code', '==', code)
      .limit(1)
      .get()

    if (reservationsSnapshot.empty) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'RESERVATION_NOT_FOUND',
          message: 'Reservation not found',
        },
      }
      return NextResponse.json(response, { status: 404 })
    }

    const doc = reservationsSnapshot.docs[0]
    const reservation = {
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate(),
      confirmedAt: doc.data().confirmedAt?.toDate(),
      cancelledAt: doc.data().cancelledAt?.toDate(),
    } as Reservation

    const response: ApiResponse = {
      ok: true,
      data: { reservation },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching reservation:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_ERROR',
        message: 'Failed to fetch reservation',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

