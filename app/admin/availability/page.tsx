'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Clock, Calendar, AlertCircle, CheckCircle, Plus, X, Settings, Users } from 'lucide-react'

interface TimeSlot {
    time: string
    available: boolean
    reservations: number
    capacity: number
    totalGuests: number
}


export default function AdminAvailability() {
    const [selectedDate, setSelectedDate] = useState(() => {
        // Use local date format to avoid timezone issues
        const today = new Date()
        const year = today.getFullYear()
        const month = String(today.getMonth() + 1).padStart(2, '0')
        const day = String(today.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
    })
    const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])
    const [loading, setLoading] = useState(true)

    const fetchAvailabilityData = useCallback(async () => {
        try {
            setLoading(true)
            const response = await fetch(`/api/availability?date=${selectedDate}&partySize=1`)
            const data = await response.json()

            if (data.ok) {
                // Get reservations for this date to calculate real availability
                const reservationsResponse = await fetch(`/api/admin/reservations/by-date?startDate=${selectedDate}&endDate=${selectedDate}`)
                const reservationsData = await reservationsResponse.json()

                const reservations = reservationsData.ok ? reservationsData.data.reservations : []

                // Create time slots with real availability data
                const slots = data.data.slots.map((time: string) => {
                    const timeReservations = reservations.filter((res: any) => res.time === time)
                    const totalReservations = timeReservations.length
                    const totalGuests = timeReservations.reduce((sum: number, res: any) => sum + res.partySize, 0)

                    // Temporary debug logging
                    if (totalReservations > 0) {
                        console.log(`Time ${time}: ${totalReservations} reservations, ${totalGuests} guests`)
                    }

                    return {
                        time,
                        available: totalReservations < 5, // Assume max 5 reservations per slot
                        reservations: totalReservations,
                        capacity: 5,
                        totalGuests
                    }
                })
                setTimeSlots(slots)
            }
        } catch (error) {
            console.error('Error fetching availability:', error)
        } finally {
            setLoading(false)
        }
    }, [selectedDate])

    useEffect(() => {
        fetchAvailabilityData()
    }, [selectedDate, fetchAvailabilityData])


    const getAvailabilityStats = () => {
        const availableSlots = timeSlots.filter(slot => slot.available).length
        const fullyBooked = timeSlots.filter(slot => !slot.available).length
        const totalReservations = timeSlots.reduce((sum, slot) => sum + slot.reservations, 0)
        const totalGuests = timeSlots.reduce((sum, slot) => sum + slot.totalGuests, 0)

        return { availableSlots, fullyBooked, totalReservations, totalGuests }
    }

    const stats = getAvailabilityStats()

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="h-64 bg-gray-200 rounded"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Availability</h1>
                    <p className="text-gray-600">Manage table availability and time slots</p>
                </div>
                <div className="flex space-x-2">
                    <Button>
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                    </Button>
                </div>
            </div>

            {/* Date Selector */}
            <Card>
                <CardHeader>
                    <CardTitle>Select Date</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center space-x-4">
                        <div>
                            <Label htmlFor="date">Date</Label>
                            <Input
                                id="date"
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-48"
                            />
                        </div>
                        <Button onClick={fetchAvailabilityData} variant="outline">
                            Refresh
                        </Button>
                    </div>
                </CardContent>
            </Card>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Clock className="h-5 w-5 mr-2" />
                                Availability for {new Date(selectedDate).toLocaleDateString()}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                    {timeSlots.map((slot) => (
                                        <div key={slot.time} className={`p-3 border rounded-lg text-center ${slot.available ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                                            }`}>
                                            <p className="font-medium">{slot.time}</p>
                                            <Badge
                                                variant="outline"
                                                className={`mt-1 ${slot.available
                                                    ? 'text-green-600 border-green-600'
                                                    : 'text-red-600 border-red-600'
                                                    }`}
                                            >
                                                {slot.available ? 'Available' : 'Booked'}
                                            </Badge>
                                            <p className="text-xs text-gray-600 mt-1">
                                                {slot.reservations} reservations ({slot.totalGuests} guests)
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Availability Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                                        <span className="text-sm">Available Slots</span>
                                    </div>
                                    <span className="font-bold text-green-600">{stats.availableSlots}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <AlertCircle className="h-4 w-4 mr-2 text-orange-500" />
                                        <span className="text-sm">Fully Booked</span>
                                    </div>
                                    <span className="font-bold text-orange-600">{stats.fullyBooked}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Users className="h-4 w-4 mr-2 text-blue-500" />
                                        <span className="text-sm">Total Guests</span>
                                    </div>
                                    <span className="font-bold text-blue-600">{stats.totalGuests}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    )
}
