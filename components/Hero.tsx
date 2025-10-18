'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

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
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
            </div>

            {/* Glass Header */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 md:space-x-4">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg md:text-xl">S</span>
                            </div>
                            <div>
                                <h2
                                    className="text-lg md:text-xl font-bold font-playfair"
                                    style={{
                                        color: '#ffffff',
                                        textShadow: '0 0 10px rgba(0,0,0,0.8)',
                                        filter: 'brightness(1.1)'
                                    }}
                                >
                                    Salsabil
                                </h2>
                                <p
                                    className="text-xs md:text-sm hidden sm:block"
                                    style={{
                                        color: '#f3f4f6',
                                        textShadow: '0 0 8px rgba(0,0,0,0.7)'
                                    }}
                                >
                                    Authentic Middle Eastern Cuisine
                                </p>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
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
                                    (e.target as HTMLElement).style.color = '#fbbf24';
                                    (e.target as HTMLElement).style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.color = '#ffffff';
                                    (e.target as HTMLElement).style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Menu
                            </a>
                            <a
                                href="/about"
                                className="transition-colors duration-300 font-medium"
                                style={{
                                    color: '#ffffff',
                                    textShadow: '0 0 8px rgba(0,0,0,0.8)',
                                    filter: 'brightness(1.1)'
                                }}
                                onMouseEnter={(e) => {
                                    (e.target as HTMLElement).style.color = '#fbbf24';
                                    (e.target as HTMLElement).style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.color = '#ffffff';
                                    (e.target as HTMLElement).style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
                                }}
                            >
                                About Us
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
                                    (e.target as HTMLElement).style.color = '#fbbf24';
                                    (e.target as HTMLElement).style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.color = '#ffffff';
                                    (e.target as HTMLElement).style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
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
                                    (e.target as HTMLElement).style.color = '#fbbf24';
                                    (e.target as HTMLElement).style.textShadow = '0 0 12px rgba(251, 191, 36, 0.8)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.color = '#ffffff';
                                    (e.target as HTMLElement).style.textShadow = '0 0 8px rgba(0,0,0,0.8)';
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Contact
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{
                                color: '#ffffff',
                                textShadow: '0 0 8px rgba(0,0,0,0.8)',
                                filter: 'brightness(1.1)'
                            }}
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <div className={`fixed inset-0 z-30 md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}>
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />

                {/* Sidebar */}
                <div className="relative w-80 h-full bg-white/95 backdrop-blur-md shadow-2xl">
                    <div className="p-6">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                                    <span className="text-white font-bold text-xl">S</span>
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold font-playfair text-gray-900">Salsabil</h2>
                                    <p className="text-sm text-gray-600">Authentic Middle Eastern Cuisine</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <X className="h-6 w-6 text-gray-600" />
                            </button>
                        </div>

                        {/* Navigation Links */}
                        <nav className="space-y-2">
                            <a
                                href="#menu"
                                className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                                    setMobileMenuOpen(false);
                                }}
                            >
                                <span className="font-medium">Menu</span>
                            </a>
                            <a
                                href="/about"
                                className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <span className="font-medium">About Us</span>
                            </a>
                            <a
                                href="#reservation"
                                className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
                                    setMobileMenuOpen(false);
                                }}
                            >
                                <span className="font-medium">Reservations</span>
                            </a>
                            <a
                                href="#contact"
                                className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                    setMobileMenuOpen(false);
                                }}
                            >
                                <span className="font-medium">Contact</span>
                            </a>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex items-center min-h-screen px-4 py-8">
                <div className="max-w-2xl w-full">
                    <div className="bg-white/20 backdrop-blur-lg rounded-3xl px-6 py-8 md:px-12 md:py-10 shadow-2xl border border-white/30 text-center">
                        <div className="flex flex-col items-center justify-center mb-6">
                            <div className="hidden md:flex items-center justify-center w-full mb-4">
                                <div className="w-16 h-0.5 mr-4 bg-white"></div>
                                <h1
                                    className="text-3xl md:text-4xl font-bold tracking-tight font-playfair text-white"
                                >
                                    {config.brand.hero.title}
                                </h1>
                                <div className="w-16 h-0.5 ml-4 bg-white"></div>
                            </div>
                            <h1 className="md:hidden text-2xl font-bold tracking-tight font-playfair text-white mb-4">
                                {config.brand.hero.title}
                            </h1>
                        </div>

                        <p className="text-sm md:text-base text-white leading-relaxed mb-8">
                            Discover authentic Middle Eastern flavors in the heart of Berlin. Experience traditional recipes passed down through generations, crafted with fresh ingredients and served with warm hospitality.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                size="lg"
                                className="text-lg px-10 py-4 text-white shadow-xl"
                                style={{
                                    backgroundColor: config.brand.colors.primary,
                                }}
                                onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Make a Reservation
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="text-lg px-10 py-4 border-2 shadow-xl"
                                style={{
                                    borderColor: config.brand.colors.primary,
                                    color: config.brand.colors.primary,
                                }}
                                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                View Menu
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

