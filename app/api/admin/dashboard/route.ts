import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'

type Reservation = {
  id: string
  date: any
  status: any
  createdAt?: Date | null
  customerName?: string
  time?: string
  partySize?: number
} & Record<string, unknown>

export async function GET(request: NextRequest) {
  try {
    // Get today's date range
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    // Get this week's date range
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay())
    startOfWeek.setHours(0, 0, 0, 0)
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 7)

    // Fetch reservations
    const reservationsSnapshot = await adminDb.collection('reservations').get()
    const reservations: Reservation[] = reservationsSnapshot.docs.map(doc => {
      const data = doc.data() as Record<string, unknown> & {
        date?: any
        status?: any
        createdAt?: { toDate?: () => Date }
      }
      return {
        id: doc.id,
        ...data,
        date: data.date,
        status: data.status,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null
      }
    })


    // Calculate statistics
    const todayReservations = reservations.filter(res => {
      const resDate = new Date(res.date)
      return resDate >= today && resDate < tomorrow
    }).length

    const weekReservations = reservations.filter(res => {
      const resDate = new Date(res.date)
      return resDate >= startOfWeek && resDate < endOfWeek
    }).length

    const pendingReservations = reservations.filter(res => res.status === 'pending').length

    // Get recent reservations (last 5)
    const recentReservations = reservations
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
      .slice(0, 5)
      .map(res => ({
        id: res.id,
        customerName: res.customerName,
        date: res.date,
        time: res.time,
        status: res.status,
        partySize: res.partySize
      }))

    // Calculate trends
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayReservations = reservations.filter(res => {
      const resDate = new Date(res.date)
      return resDate >= yesterday && resDate < today
    }).length

    const lastWeek = new Date(startOfWeek)
    lastWeek.setDate(startOfWeek.getDate() - 7)
    const lastWeekReservations = reservations.filter(res => {
      const resDate = new Date(res.date)
      return resDate >= lastWeek && resDate < startOfWeek
    }).length

    const todayTrend = yesterdayReservations > 0 
      ? Math.round(((todayReservations - yesterdayReservations) / yesterdayReservations) * 100)
      : 0

    const weekTrend = lastWeekReservations > 0
      ? Math.round(((weekReservations - lastWeekReservations) / lastWeekReservations) * 100)
      : 0

    const stats = {
      todayReservations,
      weekReservations,
      pendingReservations,
      todayTrend,
      weekTrend,
      recentReservations
    }

    return NextResponse.json({
      ok: true,
      data: stats
    })

  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json({
      ok: false,
      error: {
        message: 'Failed to fetch dashboard statistics'
      }
    }, { status: 500 })
  }
}
