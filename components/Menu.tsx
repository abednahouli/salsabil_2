'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'

interface MenuItem {
    id: string
    name: string
    description: string
    price: number
    image?: string
    isVegetarian: boolean
    isVegan: boolean
    isGlutenFree: boolean
    isSpicy: boolean
}

interface MenuSection {
    id: string
    title: string
    items: MenuItem[]
}

interface Config {
    menu: {
        sections: MenuSection[]
    }
    business: {
        currency: string
    }
}

export default function Menu() {
    const [config, setConfig] = useState<Config | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/config')
            .then(res => res.json())
            .then(data => {
                if (data.ok) {
                    setConfig(data.data)
                }
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [])

    if (loading) {
        return (
            <section id="menu" className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                    </div>
                </div>
            </section>
        )
    }

    if (!config) {
        return null
    }

    return (
        <section id="menu" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Menu</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        A taste of our authentic Middle Eastern dishes. Click below to see our complete menu.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {config.menu.sections.flatMap(section =>
                            section.items.slice(0, 1)
                        ).map((item) => (
                            <Card key={item.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                                <div className="relative h-48 w-full">
                                    {item.image ? (
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                                            <div className="text-center text-gray-500">
                                                <svg
                                                    className="w-12 h-12 mx-auto mb-2 text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={1.5}
                                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                                <p className="text-sm font-medium">No Image</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-xl">{item.name}</CardTitle>
                                        <span className="text-2xl font-bold text-orange-600">
                                            {formatCurrency(item.price, config.business.currency)}
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {item.isVegetarian && (
                                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                                                Vegetarian
                                            </Badge>
                                        )}
                                        {item.isVegan && (
                                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                                                Vegan
                                            </Badge>
                                        )}
                                        {item.isGlutenFree && (
                                            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                                                Gluten Free
                                            </Badge>
                                        )}
                                        {item.isSpicy && (
                                            <Badge variant="destructive" className="bg-red-100 text-red-800">
                                                Spicy
                                            </Badge>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600">{item.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* View All Menu Button */}
                    <div className="text-center mt-16">
                        <a
                            href="/menu"
                            className="inline-flex items-center px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl"
                        >
                            <svg
                                className="w-5 h-5 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                            View All Menu Items
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

