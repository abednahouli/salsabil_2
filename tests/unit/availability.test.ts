import { getTimeSlots, isDateInClosedDates, isTimeInBlackout } from '../../lib/utils'

describe('Availability Utils', () => {
  describe('getTimeSlots', () => {
    it('should generate correct time slots', () => {
      const slots = getTimeSlots('09:00', '17:00', 30)
      expect(slots).toContain('09:00')
      expect(slots).toContain('09:30')
      expect(slots).toContain('16:30')
      expect(slots).not.toContain('17:00')
    })

    it('should handle 15-minute slots', () => {
      const slots = getTimeSlots('10:00', '11:00', 15)
      expect(slots).toEqual(['10:00', '10:15', '10:30', '10:45'])
    })
  })

  describe('isDateInClosedDates', () => {
    it('should return true for closed dates', () => {
      const closedDates = ['2024-01-01', '2024-12-25']
      expect(isDateInClosedDates('2024-01-01', closedDates)).toBe(true)
      expect(isDateInClosedDates('2024-12-25', closedDates)).toBe(true)
    })

    it('should return false for open dates', () => {
      const closedDates = ['2024-01-01', '2024-12-25']
      expect(isDateInClosedDates('2024-01-02', closedDates)).toBe(false)
      expect(isDateInClosedDates('2024-06-15', closedDates)).toBe(false)
    })
  })

  describe('isTimeInBlackout', () => {
    it('should return true for times within blackout', () => {
      const blackouts = [{
        startDate: '2024-01-01',
        endDate: '2024-01-01',
        startTime: '14:00',
        endTime: '16:00'
      }]
      
      expect(isTimeInBlackout('2024-01-01', '15:00', blackouts)).toBe(true)
      expect(isTimeInBlackout('2024-01-01', '14:30', blackouts)).toBe(true)
    })

    it('should return false for times outside blackout', () => {
      const blackouts = [{
        startDate: '2024-01-01',
        endDate: '2024-01-01',
        startTime: '14:00',
        endTime: '16:00'
      }]
      
      expect(isTimeInBlackout('2024-01-01', '13:00', blackouts)).toBe(false)
      expect(isTimeInBlackout('2024-01-01', '17:00', blackouts)).toBe(false)
    })
  })
})

