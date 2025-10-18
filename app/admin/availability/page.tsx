'use client'

import { useState, useEffect } from 'react'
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
}

interface Blackout {
    id: string
    title: string
    startDate: string
    endDate: string
    startTime: string
    endTime: string
    reason: string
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
    const [blackouts, setBlackouts] = useState<Blackout[]>([])
    const [loading, setLoading] = useState(true)
    const [showBlackoutForm, setShowBlackoutForm] = useState(false)
    const [newBlackout, setNewBlackout] = useState({
        title: '',
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
        reason: ''
    })

    useEffect(() => {
        fetchAvailabilityData()
        fetchBlackouts()
    }, [selectedDate])

    const fetchAvailabilityData = async () => {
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
    }

    const fetchBlackouts = async () => {
        try {
            const response = await fetch('/api/admin/blackouts')
            const data = await response.json()

            if (data.ok) {
                setBlackouts(data.data.blackouts || [])
            }
        } catch (error) {
            console.error('Error fetching blackouts:', error)
        }
    }

    const createBlackout = async () => {
        try {
            const response = await fetch('/api/admin/blackouts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newBlackout),
            })

            const data = await response.json()

            if (data.ok) {
                setNewBlackout({
                    title: '',
                    startDate: '',
                    endDate: '',
                    startTime: '',
                    endTime: '',
                    reason: ''
                })
                setShowBlackoutForm(false)
                fetchBlackouts()
            }
        } catch (error) {
            console.error('Error creating blackout:', error)
        }
    }

    const deleteBlackout = async (id: string) => {
        if (!confirm('Are you sure you want to delete this blackout?')) {
            return
        }

        try {
            const response = await fetch(`/api/admin/blackouts/${id}`, {
                method: 'DELETE',
            })

            const data = await response.json()

            if (data.ok) {
                setBlackouts(prev => prev.filter(blackout => blackout.id !== id))
            }
        } catch (error) {
            console.error('Error deleting blackout:', error)
        }
    }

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
                    <Button variant="outline" onClick={() => setShowBlackoutForm(!showBlackoutForm)}>
                        <Calendar className="h-4 w-4 mr-2" />
                        Set Blackout
                    </Button>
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

            {/* Blackout Form */}
            {showBlackoutForm && (
                <Card>
                    <CardHeader>
                        <CardTitle>Create Blackout Period</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="blackout-title">Title</Label>
                                <Input
                                    id="blackout-title"
                                    value={newBlackout.title}
                                    onChange={(e) => setNewBlackout(prev => ({ ...prev, title: e.target.value }))}
                                    placeholder="e.g., Private Event"
                                />
                            </div>
                            <div>
                                <Label htmlFor="blackout-reason">Reason</Label>
                                <Input
                                    id="blackout-reason"
                                    value={newBlackout.reason}
                                    onChange={(e) => setNewBlackout(prev => ({ ...prev, reason: e.target.value }))}
                                    placeholder="e.g., Staff training"
                                />
                            </div>
                            <div>
                                <Label htmlFor="blackout-start-date">Start Date</Label>
                                <Input
                                    id="blackout-start-date"
                                    type="date"
                                    value={newBlackout.startDate}
                                    onChange={(e) => setNewBlackout(prev => ({ ...prev, startDate: e.target.value }))}
                                />
                            </div>
                            <div>
                                <Label htmlFor="blackout-end-date">End Date</Label>
                                <Input
                                    id="blackout-end-date"
                                    type="date"
                                    value={newBlackout.endDate}
                                    onChange={(e) => setNewBlackout(prev => ({ ...prev, endDate: e.target.value }))}
                                />
                            </div>
                            <div>
                                <Label htmlFor="blackout-start-time">Start Time</Label>
                                <Input
                                    id="blackout-start-time"
                                    type="time"
                                    value={newBlackout.startTime}
                                    onChange={(e) => setNewBlackout(prev => ({ ...prev, startTime: e.target.value }))}
                                />
                            </div>
                            <div>
                                <Label htmlFor="blackout-end-time">End Time</Label>
                                <Input
                                    id="blackout-end-time"
                                    type="time"
                                    value={newBlackout.endTime}
                                    onChange={(e) => setNewBlackout(prev => ({ ...prev, endTime: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="flex space-x-2 mt-4">
                            <Button onClick={createBlackout}>
                                <Plus className="h-4 w-4 mr-2" />
                                Create Blackout
                            </Button>
                            <Button variant="outline" onClick={() => setShowBlackoutForm(false)}>
                                Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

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

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Active Blackouts</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {blackouts.length === 0 ? (
                                    <p className="text-sm text-gray-500 text-center py-4">No active blackouts</p>
                                ) : (
                                    blackouts.map((blackout) => (
                                        <div key={blackout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div>
                                                <p className="font-medium">{blackout.title}</p>
                                                <p className="text-sm text-gray-600">
                                                    {new Date(blackout.startDate).toLocaleDateString()} - {new Date(blackout.endDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => deleteBlackout(blackout.id)}
                                            >
                                                <X className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
