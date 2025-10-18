'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Reservation } from '@/types/config'

export default function AdminReservations() {
    const [reservations, setReservations] = useState<Reservation[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchReservations()
    }, [])

    const fetchReservations = async () => {
        try {
            const response = await fetch('/api/admin/reservations')
            const data = await response.json()

            if (data.ok) {
                setReservations(data.data.reservations)
            } else {
                console.error('Failed to fetch reservations:', data.error)
            }
        } catch (error) {
            console.error('Error fetching reservations:', error)
        } finally {
            setLoading(false)
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-800'
            case 'pending':
                return 'bg-yellow-100 text-yellow-800'
            case 'cancelled':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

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
                    <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
                    <p className="text-gray-600">Manage restaurant reservations ({reservations.length} total)</p>
                </div>

                <div className="flex space-x-2">
                    <Button
                        variant="outline"
                        onClick={fetchReservations}
                        disabled={loading}
                    >
                        {loading ? 'Loading...' : 'Refresh'}
                    </Button>
                    <Button className="bg-orange-600 hover:bg-orange-700">
                        Export CSV
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Reservations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{reservations.length}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">
                            {reservations.filter(r => r.status === 'pending').length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Confirmed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {reservations.filter(r => r.status === 'confirmed').length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Cancelled</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {reservations.filter(r => r.status === 'cancelled').length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Reservations</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {reservations.map((reservation) => (
                            <div key={reservation.id} className="border rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-4">
                                        <h3 className="font-medium">{reservation.customerName}</h3>
                                        <Badge className={getStatusColor(reservation.status)}>
                                            {reservation.status}
                                        </Badge>
                                        <span className="text-sm text-gray-600">
                                            {reservation.code}
                                        </span>
                                    </div>

                                    <div className="flex space-x-2">
                                        {reservation.status === 'pending' && (
                                            <Button size="sm" variant="outline">
                                                Confirm
                                            </Button>
                                        )}
                                        <Button size="sm" variant="outline">
                                            Cancel
                                        </Button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                                    <div>
                                        <strong>Date:</strong> {new Date(reservation.date).toLocaleDateString()}
                                    </div>
                                    <div>
                                        <strong>Time:</strong> {reservation.time}
                                    </div>
                                    <div>
                                        <strong>Party:</strong> {reservation.partySize} people
                                    </div>
                                    <div>
                                        <strong>Phone:</strong> {reservation.customerPhone || 'N/A'}
                                    </div>
                                </div>

                                <div className="text-sm text-gray-600">
                                    <strong>Email:</strong> {reservation.customerEmail}
                                </div>

                                {reservation.specialRequests && (
                                    <div className="mt-2 text-sm text-gray-600">
                                        <strong>Special Requests:</strong> {reservation.specialRequests}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

