'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import Footer from '@/components/Footer'
import Link from 'next/link'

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

export default function MenuPage() {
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
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-600"></div>
            </div>
        )
    }

    if (!config) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Menu Not Available</h1>
                    <p className="text-gray-600">Please try again later.</p>
                </div>
            </div>
        )
    }

    return (
        <main className="min-h-screen">
            {/* Simple Header with Navigation */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Link href="/" className="text-2xl font-bold text-orange-600">
                                Salsabil
                            </Link>
                        </div>
                        <nav className="hidden md:flex items-center space-x-6">
                            <Link href="/" className="text-gray-600 hover:text-orange-600 transition-colors">
                                Home
                            </Link>
                            <Link href="/#menu" className="text-gray-600 hover:text-orange-600 transition-colors">
                                Menu
                            </Link>
                            <Link href="/#reservation" className="text-gray-600 hover:text-orange-600 transition-colors">
                                Reservations
                            </Link>
                            <Link href="/#contact" className="text-gray-600 hover:text-orange-600 transition-colors">
                                Contact
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Menu Header */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Complete Menu</h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Discover our full selection of authentic Middle Eastern dishes made with fresh ingredients and traditional recipes
                        </p>
                    </div>
                </div>
            </section>

            {/* Menu Sections */}
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto">
                    {config.menu.sections.map((section) => (
                        <div key={section.id} className="mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                {section.title}
                            </h2>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {section.items.map((item) => (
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
                                            <div className="flex flex-wrap gap-2 mt-2">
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
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    )
}
