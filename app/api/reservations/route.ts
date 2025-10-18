import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { getSiteConfig } from '@/lib/config'
import { generateReservationCode, isValidEmail, isValidPhone } from '@/lib/utils'
import { sendEmail, generateReservationEmailHTML, generateAdminNotificationHTML } from '@/lib/email'
import { ApiResponse, Reservation } from '@/types/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customerName, customerEmail, customerPhone, partySize, date, time, specialRequests } = body

    // Validate required fields
    if (!customerName || !customerEmail || !partySize || !date || !time) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_FIELDS',
          message: 'Required fields are missing',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Validate email
    if (!isValidEmail(customerEmail)) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_EMAIL',
          message: 'Invalid email address',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Validate phone if provided
    if (customerPhone && !isValidPhone(customerPhone)) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_PHONE',
          message: 'Invalid phone number',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Get config
    const config = getSiteConfig()
    const { hours, booking } = config

    // Validate party size
    if (partySize < hours.minPartySize || partySize > hours.maxPartySize) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_PARTY_SIZE',
          message: `Party size must be between ${hours.minPartySize} and ${hours.maxPartySize}`,
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Check if phone is required
    if (booking.requirePhone && !customerPhone) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'PHONE_REQUIRED',
          message: 'Phone number is required',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Generate reservation code
    const code = generateReservationCode()

    // Create reservation
    const reservation: Omit<Reservation, 'id'> = {
      code,
      customerName,
      customerEmail,
      ...(customerPhone && { customerPhone }),
      partySize,
      date,
      time,
      duration: hours.defaultDurationMinutes,
      status: 'pending',
      ...(specialRequests && { specialRequests }),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Save to Firestore
    const docRef = await adminDb.collection('reservations').add(reservation)

    // Send confirmation email to customer
    const customerEmailHTML = generateReservationEmailHTML({ id: docRef.id, ...reservation }, 'pending')
    await sendEmail({
      to: customerEmail,
      subject: booking.emailTemplates.pending,
      html: customerEmailHTML,
    })

    // Send notification email to admin
    const adminEmailHTML = generateAdminNotificationHTML({ id: docRef.id, ...reservation })
    await sendEmail({
      to: config.business.email,
      subject: booking.emailTemplates.adminNotification,
      html: adminEmailHTML,
    })

    const response: ApiResponse = {
      ok: true,
      data: {
        reservation: { id: docRef.id, ...reservation },
        message: 'Reservation created successfully',
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error creating reservation:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'RESERVATION_ERROR',
        message: 'Failed to create reservation',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

