'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Plus, Edit, Trash2, Clock } from 'lucide-react'

interface BlackoutData {
    id: string
    title: string
    startDate: string
    endDate: string
    startTime: string
    endTime: string
    reason: string
}

export default function AdminBlackouts() {
    const [blackouts, setBlackouts] = useState<BlackoutData[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchBlackouts()
    }, [])

    const fetchBlackouts = async () => {
        try {
            const response = await fetch('/api/admin/blackouts')
            const data = await response.json()

            if (data.ok) {
                setBlackouts(data.data.blackouts)
            }
        } catch (error) {
            console.error('Error fetching blackouts:', error)
        } finally {
            setLoading(false)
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
                    <h1 className="text-3xl font-bold text-gray-900">Blackout Periods</h1>
                    <p className="text-gray-600">Manage dates when reservations are not available</p>
                </div>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Blackout
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Blackouts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{blackouts.length}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">
                            {blackouts.filter(b => b.startDate.startsWith('2024-01')).length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Upcoming</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">
                            {blackouts.filter(b => new Date(b.startDate) > new Date()).length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <Calendar className="h-5 w-5 mr-2" />
                        All Blackout Periods
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {blackouts.map((blackout) => (
                            <div key={blackout.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{blackout.title}</h3>
                                        <p className="text-sm text-gray-600">{blackout.reason}</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Badge variant="outline" className="text-orange-600 border-orange-600">
                                            {new Date(blackout.startDate).toLocaleDateString()}
                                        </Badge>
                                        <div className="flex items-center space-x-1">
                                            <Button variant="outline" size="sm">
                                                <Edit className="h-3 w-3" />
                                            </Button>
                                            <Button variant="outline" size="sm">
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center text-sm text-gray-600">
                                    <Clock className="h-4 w-4 mr-2" />
                                    {blackout.startTime} - {blackout.endTime}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
