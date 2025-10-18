'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, Users, Plus, ChevronLeft, ChevronRight, Eye, Check, X, Trash2 } from 'lucide-react'
import { Reservation } from '@/types/config'

export default function AdminCalendar() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [reservations, setReservations] = useState<Reservation[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedDate, setSelectedDate] = useState<string | null>(null)

    useEffect(() => {
        fetchReservations()
    }, [])

    const fetchReservations = async () => {
        try {
            const response = await fetch('/api/admin/reservations')
            const data = await response.json()

            if (data.ok) {
                setReservations(data.data.reservations)
            }
        } catch (error) {
            console.error('Error fetching reservations:', error)
        } finally {
            setLoading(false)
        }
    }

    const updateReservationStatus = async (id: string, status: 'pending' | 'confirmed' | 'cancelled' | 'no-show') => {
        try {
            const response = await fetch(`/api/admin/reservations/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status }),
            })

            const data = await response.json()

            if (data.ok) {
                // Update local state
                setReservations(prev =>
                    prev.map(reservation =>
                        reservation.id === id
                            ? { ...reservation, status, updatedAt: new Date() }
                            : reservation
                    )
                )
            } else {
                console.error('Failed to update reservation:', data.error)
            }
        } catch (error) {
            console.error('Error updating reservation:', error)
        }
    }

    const deleteReservation = async (id: string) => {
        if (!confirm('Are you sure you want to delete this reservation?')) {
            return
        }

        try {
            const response = await fetch(`/api/admin/reservations/${id}`, {
                method: 'DELETE',
            })

            const data = await response.json()

            if (data.ok) {
                // Remove from local state
                setReservations(prev => prev.filter(reservation => reservation.id !== id))
            } else {
                console.error('Failed to delete reservation:', data.error)
            }
        } catch (error) {
            console.error('Error deleting reservation:', error)
        }
    }

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear()
        const month = date.getMonth()
        const firstDay = new Date(year, month, 1)
        const lastDay = new Date(year, month + 1, 0)
        const daysInMonth = lastDay.getDate()
        const startingDayOfWeek = firstDay.getDay()

        const days = []

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null)
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day))
        }

        return days
    }

    const getReservationsForDate = (date: Date) => {
        // Use local date format to avoid timezone issues
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        const dateString = `${year}-${month}-${day}`
        return reservations.filter(reservation => reservation.date === dateString)
    }

    const getReservationsForDateString = (dateString: string) => {
        return reservations.filter(reservation => reservation.date === dateString)
    }

    const getTodayReservations = () => {
        // Use local date format to avoid timezone issues
        const today = new Date()
        const year = today.getFullYear()
        const month = String(today.getMonth() + 1).padStart(2, '0')
        const day = String(today.getDate()).padStart(2, '0')
        const todayString = `${year}-${month}-${day}`
        return reservations.filter(reservation => reservation.date === todayString)
    }

    const getTotalGuestsToday = () => {
        return getTodayReservations().reduce((total, reservation) => total + reservation.partySize, 0)
    }

    const navigateMonth = (direction: 'prev' | 'next') => {
        setCurrentDate(prev => {
            const newDate = new Date(prev)
            if (direction === 'prev') {
                newDate.setMonth(newDate.getMonth() - 1)
            } else {
                newDate.setMonth(newDate.getMonth() + 1)
            }
            return newDate
        })
    }

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long'
        })
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-800'
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            case 'cancelled': return 'bg-red-100 text-red-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const days = getDaysInMonth(currentDate)
    const todayReservations = getTodayReservations()

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="h-96 bg-gray-200 rounded"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
                    <p className="text-gray-600">View reservations and availability</p>
                </div>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Reservation
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center">
                                    <Calendar className="h-5 w-5 mr-2" />
                                    {formatDate(currentDate)}
                                </CardTitle>
                                <div className="flex items-center space-x-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => navigateMonth('prev')}
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentDate(new Date())}
                                    >
                                        Today
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => navigateMonth('next')}
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-7 gap-1 mb-4">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                                        {day}
                                    </div>
                                ))}
                            </div>
                            <div className="grid grid-cols-7 gap-1">
                                {days.map((day, index) => {
                                    if (!day) {
                                        return <div key={index} className="h-20"></div>
                                    }

                                    const dayReservations = getReservationsForDate(day)
                                    const isToday = day.toDateString() === new Date().toDateString()
                                    // Use local date format to avoid timezone issues
                                    const dayString = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`
                                    const isSelected = selectedDate === dayString

                                    return (
                                        <div
                                            key={day.toISOString()}
                                            className={`h-20 border rounded-lg p-2 cursor-pointer hover:bg-gray-50 ${isToday ? 'bg-blue-50 border-blue-200' : ''
                                                } ${isSelected ? 'bg-orange-50 border-orange-200' : ''}`}
                                            onClick={() => setSelectedDate(dayString)}
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`text-sm font-medium ${isToday ? 'text-blue-600' : 'text-gray-900'
                                                    }`}>
                                                    {day.getDate()}
                                                </span>
                                                {dayReservations.length > 0 && (
                                                    <Badge variant="secondary" className="text-xs">
                                                        {dayReservations.length}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="space-y-1">
                                                {dayReservations.slice(0, 2).map((reservation) => (
                                                    <div key={reservation.id} className="text-xs">
                                                        <div className="flex items-center space-x-1">
                                                            <div className={`w-2 h-2 rounded-full ${reservation.status === 'confirmed' ? 'bg-green-500' :
                                                                reservation.status === 'pending' ? 'bg-yellow-500' :
                                                                    'bg-red-500'
                                                                }`}></div>
                                                            <span className="truncate">{reservation.time}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                                {dayReservations.length > 2 && (
                                                    <div className="text-xs text-gray-500">
                                                        +{dayReservations.length - 2} more
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Today&apos;s Reservations</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {todayReservations.length === 0 ? (
                                    <p className="text-sm text-gray-500 text-center py-4">No reservations today</p>
                                ) : (
                                    todayReservations.map((reservation) => (
                                        <div key={reservation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div>
                                                <p className="font-medium">{reservation.customerName}</p>
                                                <p className="text-sm text-gray-600">{reservation.time}</p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Badge variant="outline">{reservation.partySize} people</Badge>
                                                <Badge className={getStatusColor(reservation.status)}>
                                                    {reservation.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Quick Stats</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Clock className="h-4 w-4 mr-2 text-blue-500" />
                                        <span className="text-sm">Today&apos;s Bookings</span>
                                    </div>
                                    <span className="font-bold">{todayReservations.length}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Users className="h-4 w-4 mr-2 text-green-500" />
                                        <span className="text-sm">Total Guests</span>
                                    </div>
                                    <span className="font-bold">{getTotalGuestsToday()}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                                        <span className="text-sm">This Month</span>
                                    </div>
                                    <span className="font-bold">{reservations.length}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {selectedDate && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    Reservations for {new Date(selectedDate).toLocaleDateString()}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {getReservationsForDateString(selectedDate).length === 0 ? (
                                        <p className="text-sm text-gray-500 text-center py-4">No reservations</p>
                                    ) : (
                                        getReservationsForDateString(selectedDate).map((reservation) => (
                                            <div key={reservation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                <div>
                                                    <p className="font-medium">{reservation.customerName}</p>
                                                    <p className="text-sm text-gray-600">{reservation.time}</p>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <Badge variant="outline">{reservation.partySize} people</Badge>
                                                    <Badge className={getStatusColor(reservation.status)}>
                                                        {reservation.status}
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}
