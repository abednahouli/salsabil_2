'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Users, Clock, TrendingUp } from 'lucide-react'

interface DashboardStats {
    todayReservations: number
    weekReservations: number
    pendingReservations: number
    totalTables: number
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // TODO: Fetch real stats from API
        // For now, show mock data
        setTimeout(() => {
            setStats({
                todayReservations: 12,
                weekReservations: 45,
                pendingReservations: 3,
                totalTables: 8,
            })
            setLoading(false)
        }, 1000)
    }, [])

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
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600">Welcome to the Salsabil admin panel</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Today's Reservations</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.todayReservations}</div>
                        <p className="text-xs text-muted-foreground">
                            +2 from yesterday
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
                        <p className="text-xs text-muted-foreground">
                            +12% from last week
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

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Tables</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.totalTables}</div>
                        <p className="text-xs text-muted-foreground">
                            Available for booking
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
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">John Doe</p>
                                    <p className="text-sm text-gray-600">Today, 7:00 PM</p>
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                    Confirmed
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Jane Smith</p>
                                    <p className="text-sm text-gray-600">Tomorrow, 6:30 PM</p>
                                </div>
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                    Pending
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Mike Johnson</p>
                                    <p className="text-sm text-gray-600">Tomorrow, 8:00 PM</p>
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                    Confirmed
                                </span>
                            </div>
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
                            <button className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                                <div className="font-medium">Manage Tables</div>
                                <div className="text-sm text-gray-600">Add or modify table configurations</div>
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

