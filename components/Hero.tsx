'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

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
        hero: {
            title: string
            subtitle: string
            imagePath: string
        }
    }
    business: {
        phone: string
        address: {
            street: string
            city: string
            postalCode: string
        }
    }
}

export default function Hero() {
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
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
            </div>
        )
    }

    if (!config) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Salsabil</h1>
                    <p className="text-xl text-gray-600">Authentic Falafel & Shawarma in Berlin</p>
                </div>
            </div>
        )
    }

    return (
        <section
            className="relative min-h-screen flex items-center justify-center"
            style={{ backgroundColor: config.brand.colors.background }}
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={config.brand.hero.imagePath}
                    alt="Salsabil Restaurant"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Glass Header */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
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
                                        color: '#ffffff',
                                        textShadow: '0 0 10px rgba(0,0,0,0.8)',
                                        filter: 'brightness(1.1)'
                                    }}
                                >
                                    Salsabil
                                </h2>
                                <p
                                    className="text-sm"
                                    style={{
                                        color: '#f3f4f6',
                                        textShadow: '0 0 8px rgba(0,0,0,0.7)'
                                    }}
                                >
                                    Authentic Middle Eastern Cuisine
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center space-x-6">
                            <a
                                href="#menu"
                                className="transition-colors duration-300 font-medium"
                                style={{
                                    color: '#ffffff',
                                    textShadow: '0 0 8px rgba(0,0,0,0.8)',
                                    filter: 'brightness(1.1)'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = '#fbbf24';
                                    e.target.style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = '#ffffff';
                                    e.target.style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Menu
                            </a>
                            <a
                                href="#reservation"
                                className="transition-colors duration-300 font-medium"
                                style={{
                                    color: '#ffffff',
                                    textShadow: '0 0 8px rgba(0,0,0,0.8)',
                                    filter: 'brightness(1.1)'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = '#fbbf24';
                                    e.target.style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = '#ffffff';
                                    e.target.style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Reservations
                            </a>
                            <a
                                href="#contact"
                                className="transition-colors duration-300 font-medium"
                                style={{
                                    color: '#ffffff',
                                    textShadow: '0 0 8px rgba(0,0,0,0.8)',
                                    filter: 'brightness(1.1)'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = '#fbbf24';
                                    e.target.style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = '#ffffff';
                                    e.target.style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Contact
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto pt-20">
                <h1
                    className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight font-playfair animate-fade-in-up"
                    style={{
                        color: config.brand.colors.primary,
                    }}
                >
                    {config.brand.hero.title}
                </h1>
                <p
                    className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed"
                    style={{
                        color: '#ffffff',
                        textShadow: '0 0 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.6)',
                        filter: 'brightness(1.1)'
                    }}
                >
                    {config.brand.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        size="lg"
                        className="text-lg px-8 py-4"
                        style={{
                            backgroundColor: config.brand.colors.primary,
                            color: 'white'
                        }}
                        onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Make a Reservation
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="text-lg px-8 py-4 border-white text-gray-900"
                        onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View Menu
                    </Button>
                </div>

                {/* Contact Info Card */}
                <Card className="mt-12 max-w-md mx-auto bg-white/90 backdrop-blur-sm">
                    <CardContent className="p-6 text-gray-900">
                        <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
                        <p className="text-sm mb-1">{config.business.address.street}</p>
                        <p className="text-sm mb-2">{config.business.address.postalCode} {config.business.address.city}</p>
                        <p className="text-sm font-medium">
                            <a
                                href={`tel:${config.business.phone}`}
                                className="hover:underline"
                            >
                                {config.business.phone}
                            </a>
                        </p>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}

