'use client'

import { useState, useEffect } from 'react'
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react'

interface Config {
    brand: {
        name: string
        tagline: string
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
    social: {
        facebook?: string
        instagram?: string
        twitter?: string
    }
    legal: {
        privacyPolicy?: string
        termsOfService?: string
        imprint?: string
    }
}

export default function Footer() {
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
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
                    </div>
                </div>
            </footer>
        )
    }

    if (!config) {
        return (
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-4">Salsabil</h3>
                        <p className="text-gray-400">Authentic Falafel & Shawarma in Berlin</p>
                    </div>
                </div>
            </footer>
        )
    }

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">{config.brand.name}</h3>
                        <p className="text-gray-400 mb-4">{config.brand.tagline}</p>
                        <div className="flex space-x-4">
                            {config.social.facebook && (
                                <a
                                    href={config.social.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    <Facebook className="h-5 w-5" />
                                </a>
                            )}
                            {config.social.instagram && (
                                <a
                                    href={config.social.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    <Instagram className="h-5 w-5" />
                                </a>
                            )}
                            {config.social.twitter && (
                                <a
                                    href={config.social.twitter}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    <Twitter className="h-5 w-5" />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-orange-500" />
                                <span className="text-gray-400">
                                    {config.business.address.street}, {config.business.address.postalCode} {config.business.address.city}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-orange-500" />
                                <a
                                    href={`tel:${config.business.phone}`}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    {config.business.phone}
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-orange-500" />
                                <a
                                    href={`mailto:${config.business.email}`}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    {config.business.email}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="#menu"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Menu
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/about"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#reservation"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Reservations
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#gallery"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Gallery
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#contact"
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            {config.legal.privacyPolicy && (
                                <li>
                                    <a
                                        href={config.legal.privacyPolicy}
                                        className="text-gray-400 hover:text-orange-500 transition-colors"
                                    >
                                        Privacy Policy
                                    </a>
                                </li>
                            )}
                            {config.legal.termsOfService && (
                                <li>
                                    <a
                                        href={config.legal.termsOfService}
                                        className="text-gray-400 hover:text-orange-500 transition-colors"
                                    >
                                        Terms of Service
                                    </a>
                                </li>
                            )}
                            {config.legal.imprint && (
                                <li>
                                    <a
                                        href={config.legal.imprint}
                                        className="text-gray-400 hover:text-orange-500 transition-colors"
                                    >
                                        Imprint
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400">
                        © {new Date().getFullYear()} {config.brand.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

