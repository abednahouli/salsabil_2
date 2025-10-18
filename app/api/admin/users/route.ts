import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // Get all admin users from Firestore
    const usersSnapshot = await adminDb
      .collection('adminUsers')
      .orderBy('email')
      .get()

    const users = usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))

    const response: ApiResponse = {
      ok: true,
      data: { users },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching users:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_USERS_ERROR',
        message: 'Failed to fetch users',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}
