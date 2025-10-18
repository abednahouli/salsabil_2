import { NextRequest, NextResponse } from 'next/server'
import { getSiteConfig } from '@/lib/config'
import { getTimeSlots, isDateInClosedDates, getWeekdayName, isPastDate, isPastTime } from '@/lib/utils'
import { ApiResponse } from '@/types/config'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date')
    const partySize = parseInt(searchParams.get('partySize') || '1')

    if (!date) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_DATE',
          message: 'Date parameter is required',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Get config
    const config = getSiteConfig()
    const { hours } = config

    // Check if date is in the past
    if (isPastDate(date)) {
      const response: ApiResponse = {
        ok: true,
        data: { slots: [] },
      }
      return NextResponse.json(response)
    }

    // Check if date is closed
    if (isDateInClosedDates(date, hours.closedDates)) {
      const response: ApiResponse = {
        ok: true,
        data: { slots: [] },
      }
      return NextResponse.json(response)
    }

    // Get weekday schedule
    const weekday = getWeekdayName(date)
    const daySchedule = hours.week[weekday as keyof typeof hours.week]

    if (!daySchedule.isOpen || !daySchedule.openTime || !daySchedule.closeTime) {
      const response: ApiResponse = {
        ok: true,
        data: { slots: [] },
      }
      return NextResponse.json(response)
    }

    // Get all possible time slots
    const allSlots = getTimeSlots(daySchedule.openTime, daySchedule.closeTime, hours.slotMinutes)

    // For now, let's simplify the availability logic
    // We'll assume we have unlimited capacity and just filter by past times
    const availableSlots = allSlots.filter(slot => {
      // Check if slot is in the past
      if (isPastTime(date, slot)) {
        return false
      }

      // For now, assume we have unlimited capacity
      // TODO: Implement proper table capacity checking and blackout checking
      return true
    })

    const response: ApiResponse = {
      ok: true,
      data: { slots: availableSlots },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error checking availability:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'AVAILABILITY_ERROR',
        message: 'Failed to check availability',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

