'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

interface Config {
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

export default function Contact() {
    const [config, setConfig] = useState<Config | null>(null)
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    })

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

    const onSubmit = async (data: ContactFormData) => {
        setSubmitting(true)

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            const result = await response.json()

            if (result.ok) {
                setSuccess(true)
                reset()
                setTimeout(() => setSuccess(false), 5000)
            } else {
                alert(result.error?.message || 'Failed to send message')
            }
        } catch (error) {
            alert('Failed to send message')
        } finally {
            setSubmitting(false)
        }
    }

    const getOpeningHours = () => {
        if (!config) return []

        const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
        const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

        return weekdays.map((day, index) => {
            const schedule = config.hours.week[day]
            return {
                day: dayNames[index],
                isOpen: schedule.isOpen,
                hours: schedule.isOpen ? `${schedule.openTime} - ${schedule.closeTime}` : 'Closed'
            }
        })
    }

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
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Get in touch with us for any questions or special requests
                    </p>
                </div>

                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MapPin className="h-5 w-5 text-orange-600" />
                                    Address
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">
                                    {config.business.address.street}<br />
                                    {config.business.address.postalCode} {config.business.address.city}
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Phone className="h-5 w-5 text-orange-600" />
                                    Phone
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <a
                                    href={`tel:${config.business.phone}`}
                                    className="text-orange-600 hover:underline"
                                >
                                    {config.business.phone}
                                </a>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Mail className="h-5 w-5 text-orange-600" />
                                    Email
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <a
                                    href={`mailto:${config.business.email}`}
                                    className="text-orange-600 hover:underline"
                                >
                                    {config.business.email}
                                </a>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-orange-600" />
                                    Opening Hours
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    {getOpeningHours().map((schedule) => (
                                        <div key={schedule.day} className="flex justify-between">
                                            <span className="font-medium">{schedule.day}</span>
                                            <span className={schedule.isOpen ? 'text-gray-600' : 'text-red-500'}>
                                                {schedule.hours}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Send us a Message</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {success && (
                                    <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                                        Thank you for your message! We&apos;ll get back to you soon.
                                    </div>
                                )}

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="name">Name *</Label>
                                            <Input
                                                id="name"
                                                {...register('name')}
                                                className={errors.name ? 'border-red-500' : ''}
                                            />
                                            {errors.name && (
                                                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                            )}
                                        </div>

                                        <div>
                                            <Label htmlFor="email">Email *</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                {...register('email')}
                                                className={errors.email ? 'border-red-500' : ''}
                                            />
                                            {errors.email && (
                                                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="subject">Subject *</Label>
                                        <Input
                                            id="subject"
                                            {...register('subject')}
                                            className={errors.subject ? 'border-red-500' : ''}
                                        />
                                        {errors.subject && (
                                            <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="message">Message *</Label>
                                        <Textarea
                                            id="message"
                                            {...register('message')}
                                            rows={5}
                                            className={errors.message ? 'border-red-500' : ''}
                                        />
                                        {errors.message && (
                                            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full bg-orange-600 hover:bg-orange-700"
                                        disabled={submitting}
                                    >
                                        {submitting ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Map Section */}
                <div className="mt-16 max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Find Us</h3>
                        <p className="text-gray-600">Visit us at our location in Berlin</p>
                    </div>
                    <div className="bg-white rounded-lg overflow-hidden shadow-lg">
                        <div className="relative w-full h-96">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.123456789!2d13.4169576!3d52.5361592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84e016283336b%3A0xc23e60d3b3442c1b!2sSalsabil%202.!5e0!3m2!1sen!2sde!4v1234567890123!5m2!1sen!2sde"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Salsabil Restaurant Location"
                            ></iframe>
                        </div>
                        <div className="p-4 bg-gray-50">
                            <div className="text-center">
                                <a
                                    href="https://www.google.com/maps/place/Salsabil+2./@52.5361592,13.4169576,17z/data=!3m1!4b1!4m6!3m5!1s0x47a84e016283336b:0xc23e60d3b3442c1b!8m2!3d52.5361592!4d13.4195325!16s%2Fg%2F1tnqg03q?entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium"
                                >
                                    <MapPin className="h-4 w-4" />
                                    Open in Google Maps
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

