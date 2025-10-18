'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, Plus, Edit, Trash2, Users } from 'lucide-react'

interface TableData {
    id: string
    name: string
    capacity: number
    status: string
    location: string
    isActive: boolean
}

export default function AdminTables() {
    const [tables, setTables] = useState<TableData[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchTables()
    }, [])

    const fetchTables = async () => {
        try {
            const response = await fetch('/api/admin/tables')
            const data = await response.json()

            if (data.ok) {
                setTables(data.data.tables)
            }
        } catch (error) {
            console.error('Error fetching tables:', error)
        } finally {
            setLoading(false)
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Available': return 'text-green-600 border-green-600'
            case 'Occupied': return 'text-red-600 border-red-600'
            case 'Reserved': return 'text-orange-600 border-orange-600'
            case 'Maintenance': return 'text-gray-600 border-gray-600'
            default: return 'text-gray-600 border-gray-600'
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
                    <h1 className="text-3xl font-bold text-gray-900">Table Management</h1>
                    <p className="text-gray-600">Manage restaurant tables and seating</p>
                </div>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Table
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Tables</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{tables.length}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Available</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {tables.filter(t => t.status === 'Available').length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Occupied</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {tables.filter(t => t.status === 'Occupied').length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Capacity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {tables.reduce((sum, table) => sum + table.capacity, 0)}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <Table className="h-5 w-5 mr-2" />
                        All Tables
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tables.map((table) => (
                            <div key={table.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="font-medium text-gray-900">{table.name}</h3>
                                    <Badge variant="outline" className={getStatusColor(table.status)}>
                                        {table.status}
                                    </Badge>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Users className="h-4 w-4 mr-2" />
                                        Capacity: {table.capacity} people
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <span className="mr-2">📍</span>
                                        Location: {table.location}
                                    </div>
                                </div>

                                <div className="flex items-center space-x-2 mt-4">
                                    <Button variant="outline" size="sm">
                                        <Edit className="h-3 w-3 mr-1" />
                                        Edit
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Trash2 className="h-3 w-3 mr-1" />
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
