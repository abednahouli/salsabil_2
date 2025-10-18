import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    // Get all blackouts from Firestore
    const blackoutsSnapshot = await adminDb
      .collection('blackouts')
      .orderBy('startDate', 'desc')
      .get()

    const blackouts = blackoutsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))

    const response: ApiResponse = {
      ok: true,
      data: { blackouts },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching blackouts:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'FETCH_BLACKOUTS_ERROR',
        message: 'Failed to fetch blackouts',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, startDate, endDate, startTime, endTime, reason } = body

    if (!title || !startDate || !endDate || !startTime || !endTime) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_FIELDS',
          message: 'Title, dates, and times are required',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Create blackout
    const blackout = {
      title,
      startDate,
      endDate,
      startTime,
      endTime,
      reason: reason || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const docRef = await adminDb.collection('blackouts').add(blackout)

    const response: ApiResponse = {
      ok: true,
      data: { id: docRef.id, ...blackout },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error creating blackout:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'CREATE_BLACKOUT_ERROR',
        message: 'Failed to create blackout',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}