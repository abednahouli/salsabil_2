import { NextRequest, NextResponse } from 'next/server'
import { adminAuth } from '@/lib/firebase-admin'
import { ApiResponse } from '@/types/config'
import { cookies } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { idToken } = body

    if (!idToken) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_TOKEN',
          message: 'ID token is required',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Verify the ID token
    const decodedToken = await adminAuth.verifyIdToken(idToken)
    const uid = decodedToken.uid

    // Check if user is an admin
    const adminDoc = await adminAuth.getUser(uid)
    const isAdmin = adminDoc.customClaims?.role === 'admin'

    if (!isAdmin) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User is not an admin',
        },
      }
      return NextResponse.json(response, { status: 403 })
    }

    // Create session cookie
    const expiresIn = 60 * 60 * 24 * 5 * 1000 // 5 days
    const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn })

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set('admin-session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: expiresIn,
    })

    const response: ApiResponse = {
      ok: true,
      data: {
        message: 'Session created successfully',
        user: {
          uid: decodedToken.uid,
          email: decodedToken.email,
        },
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error creating session:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'SESSION_ERROR',
        message: 'Failed to create session',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get('admin-session')?.value

    if (sessionCookie) {
      try {
        await adminAuth.verifySessionCookie(sessionCookie)
        await adminAuth.revokeRefreshTokens(sessionCookie)
      } catch (error) {
        // Session might already be invalid, continue with logout
        console.log('Session already invalid:', error)
      }
    }

    // Clear cookie
    cookieStore.delete('admin-session')

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Session ended successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error ending session:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'LOGOUT_ERROR',
        message: 'Failed to end session',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

