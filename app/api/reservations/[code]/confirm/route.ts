import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { getSiteConfig } from '@/lib/config'
import { sendEmail, generateReservationEmailHTML } from '@/lib/email'
import { ApiResponse, Reservation } from '@/types/config'

export async function POST(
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
    const reservationData = doc.data()

    if (reservationData.status !== 'pending') {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_STATUS',
          message: 'Reservation is not in pending status',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Update reservation status
    await doc.ref.update({
      status: 'confirmed',
      confirmedAt: new Date(),
      updatedAt: new Date(),
    })

    // Get config for email templates
    const config = getSiteConfig()

    // Send confirmation email to customer
    const confirmedReservation = {
      id: doc.id,
      ...reservationData,
      status: 'confirmed'
    } as Reservation
    const customerEmailHTML = generateReservationEmailHTML(
      confirmedReservation,
      'confirmed'
    )
    await sendEmail({
      to: reservationData.customerEmail,
      subject: config.booking.emailTemplates.confirmed,
      html: customerEmailHTML,
    })

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Reservation confirmed successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error confirming reservation:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'CONFIRM_ERROR',
        message: 'Failed to confirm reservation',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

