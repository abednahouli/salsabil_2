import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status } = body

    if (!status || !['pending', 'confirmed', 'cancelled'].includes(status)) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_STATUS',
          message: 'Status must be pending, confirmed, or cancelled',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Update reservation status
    await adminDb.collection('reservations').doc(id).update({
      status,
      updatedAt: new Date(),
      ...(status === 'confirmed' && { confirmedAt: new Date() }),
    })

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Reservation updated successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error updating reservation:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'UPDATE_RESERVATION_ERROR',
        message: 'Failed to update reservation',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Delete reservation
    await adminDb.collection('reservations').doc(id).delete()

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Reservation deleted successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting reservation:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'DELETE_RESERVATION_ERROR',
        message: 'Failed to delete reservation',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}
