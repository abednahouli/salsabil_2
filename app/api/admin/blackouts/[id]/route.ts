import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Delete blackout
    await adminDb.collection('blackouts').doc(id).delete()

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Blackout deleted successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting blackout:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'DELETE_BLACKOUT_ERROR',
        message: 'Failed to delete blackout',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}