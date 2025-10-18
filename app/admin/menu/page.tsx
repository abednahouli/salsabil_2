'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Trash2, Eye } from 'lucide-react'
import { SiteConfig } from '@/types/config'
import Image from 'next/image'

export default function AdminMenu() {
    const [config, setConfig] = useState<SiteConfig | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchConfig()
    }, [])

    const fetchConfig = async () => {
        try {
            const response = await fetch('/api/config')
            const data = await response.json()

            if (data.ok) {
                setConfig(data.data)
            }
        } catch (error) {
            console.error('Failed to fetch config:', error)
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

    if (!config) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Menu Not Found</h2>
                <p className="text-gray-600">Unable to load menu configuration.</p>
            </div>
        )
    }

    const totalItems = config.menu.sections.reduce((total, section) => total + section.items.length, 0)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
                    <p className="text-gray-600">View and manage your restaurant menu</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button asChild>
                        <a href="/admin/settings?tab=menu">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Menu
                        </a>
                    </Button>
                    <Button variant="outline" asChild>
                        <a href="/" target="_blank">
                            <Eye className="h-4 w-4 mr-2" />
                            View Live Menu
                        </a>
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Sections</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{config.menu.sections.length}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalItems}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Average Price</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            €{totalItems > 0 ? (config.menu.sections.flatMap(s => s.items).reduce((sum, item) => sum + item.price, 0) / totalItems).toFixed(2) : '0.00'}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-6">
                {config.menu.sections.map((section, sectionIndex) => (
                    <Card key={section.id}>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-xl">{section.title}</CardTitle>
                                    <p className="text-sm text-gray-600">{section.items.length} items</p>
                                </div>
                                <Badge variant="outline" className="text-orange-600 border-orange-600">
                                    {section.items.length} items
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {section.items.map((item) => (
                                    <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                        {/* Product Image */}
                                        {item.image && (
                                            <div className="mb-3">
                                                <div className="w-full h-32 rounded-lg overflow-hidden bg-gray-100">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        width={300}
                                                        height={128}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = 'none'
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex items-start justify-between mb-2">
                                            <h4 className="font-medium text-gray-900">{item.name}</h4>
                                            <span className="text-lg font-bold text-green-600">€{item.price.toFixed(2)}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                                        <div className="flex flex-wrap gap-1">
                                            {item.isVegetarian && <Badge variant="secondary" className="text-xs">Vegetarian</Badge>}
                                            {item.isVegan && <Badge variant="secondary" className="text-xs">Vegan</Badge>}
                                            {item.isGlutenFree && <Badge variant="secondary" className="text-xs">Gluten Free</Badge>}
                                            {item.isSpicy && <Badge variant="secondary" className="text-xs">Spicy</Badge>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
