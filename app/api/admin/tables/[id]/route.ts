import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const { name, capacity, isActive } = body

    const updateData: any = {
      updatedAt: new Date(),
    }

    if (name !== undefined) updateData.name = name
    if (capacity !== undefined) {
      if (capacity < 1 || capacity > 20) {
        const response: ApiResponse = {
          ok: false,
          error: {
            code: 'INVALID_CAPACITY',
            message: 'Capacity must be between 1 and 20',
          },
        }
        return NextResponse.json(response, { status: 400 })
      }
      updateData.capacity = capacity
    }
    if (isActive !== undefined) updateData.isActive = isActive

    await adminDb.collection('tables').doc(id).update(updateData)

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Table updated successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error updating table:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'UPDATE_ERROR',
        message: 'Failed to update table',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Check if table has any reservations
    const reservationsSnapshot = await adminDb
      .collection('reservations')
      .where('tableId', '==', id)
      .where('status', 'in', ['pending', 'confirmed'])
      .get()

    if (!reservationsSnapshot.empty) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'TABLE_IN_USE',
          message: 'Cannot delete table with active reservations',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    await adminDb.collection('tables').doc(id).delete()

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Table deleted successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting table:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'DELETE_ERROR',
        message: 'Failed to delete table',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

