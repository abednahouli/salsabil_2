'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Clock, Users, Heart } from 'lucide-react'

interface Config {
    brand: {
        name: string
        tagline: string
        colors: {
            primary: string
            secondary: string
            accent: string
            background: string
            foreground: string
        }
    }
    business: {
        phone: string
        email: string
        address: {
            street: string
            city: string
            postalCode: string
        }
    }
    hours: {
        week: {
            [key: string]: {
                isOpen: boolean
                openTime?: string
                closeTime?: string
            }
        }
    }
}

export default function About() {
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
            <section className="py-20 bg-white">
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
        <div className="min-h-screen bg-white">
            {/* Header Navigation */}
            <div className="bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <div>
                                <h2
                                    className="text-xl font-bold font-playfair"
                                    style={{
                                        color: config.brand.colors.primary,
                                    }}
                                >
                                    {config.brand.name}
                                </h2>
                                <p className="text-sm text-gray-600">
                                    Authentic Middle Eastern Cuisine
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center space-x-6">
                            <Link
                                href="/#menu"
                                className="transition-colors duration-300 font-medium text-gray-700 hover:text-orange-600"
                            >
                                Menu
                            </Link>
                            <Link
                                href="/about"
                                className="transition-colors duration-300 font-medium text-orange-600"
                            >
                                About Us
                            </Link>
                            <Link
                                href="/#reservation"
                                className="transition-colors duration-300 font-medium text-gray-700 hover:text-orange-600"
                            >
                                Reservations
                            </Link>
                            <Link
                                href="/#contact"
                                className="transition-colors duration-300 font-medium text-gray-700 hover:text-orange-600"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section
                className="relative py-20 bg-gradient-to-br from-orange-50 to-orange-100"
                style={{ backgroundColor: config.brand.colors.background }}
            >
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 font-playfair">
                            About {config.brand.name}
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Discover our story, our passion, and our commitment to authentic Middle Eastern cuisine
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900 mb-6 font-playfair">Our Story</h2>
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p>
                                        Founded with a passion for authentic Middle Eastern cuisine, {config.brand.name} brings the rich flavors and traditions of the Middle East to the heart of Berlin. Our journey began with a simple mission: to share the authentic taste of home-cooked Middle Eastern dishes with our community.
                                    </p>
                                    <p>
                                        Every dish we serve tells a story of tradition, family recipes passed down through generations, and the warm hospitality that defines Middle Eastern culture. We believe that food is more than sustenance—it&apos;s a bridge that connects people, cultures, and memories.
                                    </p>
                                    <p>
                                        From our signature falafel, made fresh daily with the finest ingredients, to our tender shawarma and aromatic rice dishes, every item on our menu is crafted with love, attention to detail, and respect for traditional cooking methods.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-gray-100 rounded-2xl p-8">
                                <div className="grid grid-cols-2 gap-6">
                                    <Card className="text-center p-4">
                                        <CardContent className="p-4">
                                            <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                                            <h3 className="font-semibold text-gray-900">Family Recipes</h3>
                                            <p className="text-sm text-gray-600">Traditional recipes passed down through generations</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="text-center p-4">
                                        <CardContent className="p-4">
                                            <Heart className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                                            <h3 className="font-semibold text-gray-900">Made with Love</h3>
                                            <p className="text-sm text-gray-600">Every dish prepared with care and passion</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="text-center p-4">
                                        <CardContent className="p-4">
                                            <MapPin className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                                            <h3 className="font-semibold text-gray-900">Berlin Location</h3>
                                            <p className="text-sm text-gray-600">Serving our community since day one</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="text-center p-4">
                                        <CardContent className="p-4">
                                            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                                            <h3 className="font-semibold text-gray-900">Fresh Daily</h3>
                                            <p className="text-sm text-gray-600">All ingredients sourced fresh every day</p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl font-bold text-gray-900 mb-12 font-playfair">Our Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Heart className="h-8 w-8 text-orange-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Authenticity</h3>
                                <p className="text-gray-600">
                                    We stay true to traditional recipes and cooking methods, ensuring every dish reflects the authentic flavors of the Middle East.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="h-8 w-8 text-orange-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
                                <p className="text-gray-600">
                                    We believe in bringing people together through food, creating a welcoming space where everyone feels at home.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Clock className="h-8 w-8 text-orange-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality</h3>
                                <p className="text-gray-600">
                                    We use only the freshest ingredients and take pride in every dish we serve, ensuring consistent quality and taste.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visit Us */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl font-bold text-gray-900 mb-8 font-playfair">Visit Us</h2>
                        <p className="text-xl text-gray-600 mb-12">
                            Experience the authentic taste of Middle Eastern cuisine in the heart of Berlin
                        </p>
                        <div className="grid md:grid-cols-2 gap-8">
                            <Card className="p-6">
                                <CardContent>
                                    <MapPin className="h-8 w-8 text-orange-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Location</h3>
                                    <p className="text-gray-600">
                                        {config.business.address.street}<br />
                                        {config.business.address.postalCode} {config.business.address.city}
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="p-6">
                                <CardContent>
                                    <Clock className="h-8 w-8 text-orange-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Opening Hours</h3>
                                    <div className="text-gray-600">
                                        {Object.entries(config.hours.week).map(([day, schedule]) => (
                                            <div key={day} className="flex justify-between">
                                                <span className="capitalize">{day}</span>
                                                <span>{schedule.isOpen ? `${schedule.openTime} - ${schedule.closeTime}` : 'Closed'}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
