'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Users, Clock, TrendingUp, RefreshCw } from 'lucide-react'

interface DashboardStats {
    todayReservations: number
    weekReservations: number
    pendingReservations: number
    todayTrend: number
    weekTrend: number
    recentReservations: Array<{
        id: string
        customerName: string
        date: string
        time: string
        status: string
        partySize: number
    }>
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchDashboardStats()
    }, [])

    const fetchDashboardStats = async () => {
        try {
            const response = await fetch('/api/admin/dashboard')
            const data = await response.json()

            if (data.ok) {
                setStats(data.data)
            } else {
                console.error('Failed to fetch dashboard stats:', data.error)
                // Fallback to mock data if API fails
                setStats({
                    todayReservations: 0,
                    weekReservations: 0,
                    pendingReservations: 0,
                    todayTrend: 0,
                    weekTrend: 0,
                    recentReservations: []
                })
            }
        } catch (error) {
            console.error('Error fetching dashboard stats:', error)
            // Fallback to mock data if API fails
            setStats({
                todayReservations: 0,
                weekReservations: 0,
                pendingReservations: 0,
                todayTrend: 0,
                weekTrend: 0,
                recentReservations: []
            })
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <Card key={i}>
                            <CardContent className="p-6">
                                <div className="animate-pulse">
                                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600">Welcome to the Salsabil admin panel</p>
                </div>
                <Button
                    onClick={fetchDashboardStats}
                    disabled={loading}
                    variant="outline"
                    className="flex items-center gap-2"
                >
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Today&apos;s Reservations</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.todayReservations}</div>
                        <p className={`text-xs ${(stats?.todayTrend ?? 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {(stats?.todayTrend ?? 0) >= 0 ? '+' : ''}{stats?.todayTrend ?? 0}% from yesterday
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">This Week</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.weekReservations}</div>
                        <p className={`text-xs ${(stats?.weekTrend ?? 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {(stats?.weekTrend ?? 0) >= 0 ? '+' : ''}{stats?.weekTrend ?? 0}% from last week
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.pendingReservations}</div>
                        <p className="text-xs text-muted-foreground">
                            Awaiting confirmation
                        </p>
                    </CardContent>
                </Card>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Reservations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {stats?.recentReservations && stats.recentReservations.length > 0 ? (
                                stats.recentReservations.map((reservation) => (
                                    <div key={reservation.id} className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{reservation.customerName}</p>
                                            <p className="text-sm text-gray-600">
                                                {new Date(reservation.date).toLocaleDateString()}, {reservation.time}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Party of {reservation.partySize}
                                            </p>
                                        </div>
                                        <span className={`px-2 py-1 text-xs rounded-full ${reservation.status === 'confirmed'
                                            ? 'bg-green-100 text-green-800'
                                            : reservation.status === 'pending'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}>
                                            {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <p>No recent reservations</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <button className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                                <div className="font-medium">View All Reservations</div>
                                <div className="text-sm text-gray-600">Manage bookings and confirmations</div>
                            </button>
                            <button className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                                <div className="font-medium">Update Settings</div>
                                <div className="text-sm text-gray-600">Modify restaurant configuration</div>
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

