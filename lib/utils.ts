import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'EUR'): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('de-DE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':')
  return `${hours}:${minutes}`
}

export function generateReservationCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = ''
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

export function getTimeSlots(
  openTime: string,
  closeTime: string,
  slotMinutes: number
): string[] {
  const slots: string[] = []
  const [openHour, openMin] = openTime.split(':').map(Number)
  const [closeHour, closeMin] = closeTime.split(':').map(Number)
  
  const openMinutes = openHour * 60 + openMin
  const closeMinutes = closeHour * 60 + closeMin
  
  for (let minutes = openMinutes; minutes < closeMinutes; minutes += slotMinutes) {
    const hour = Math.floor(minutes / 60)
    const min = minutes % 60
    slots.push(`${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`)
  }
  
  return slots
}

export function isDateInClosedDates(date: string, closedDates: string[]): boolean {
  return closedDates.includes(date)
}

export function isTimeInBlackout(
  date: string,
  time: string,
  blackouts: Array<{ startDate: string; endDate: string; startTime: string; endTime: string }>
): boolean {
  const reservationDateTime = new Date(`${date}T${time}`)
  
  return blackouts.some(blackout => {
    const blackoutStart = new Date(`${blackout.startDate}T${blackout.startTime}`)
    const blackoutEnd = new Date(`${blackout.endDate}T${blackout.endTime}`)
    
    return reservationDateTime >= blackoutStart && reservationDateTime <= blackoutEnd
  })
}

export function getWeekdayName(date: string): string {
  const d = new Date(date)
  const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  return weekdays[d.getDay()]
}

export function addDays(date: string, days: number): string {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  // Use local date format to avoid timezone issues
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayString(): string {
  // Use local date format to avoid timezone issues
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isPastDate(date: string): boolean {
  const today = getTodayString()
  return date < today
}

export function isPastTime(date: string, time: string): boolean {
  const now = new Date()
  // Create reservation date/time in local timezone
  const [year, month, day] = date.split('-').map(Number)
  const [hours, minutes] = time.split(':').map(Number)
  const reservationDateTime = new Date(year, month - 1, day, hours, minutes)
  return reservationDateTime < now
}

