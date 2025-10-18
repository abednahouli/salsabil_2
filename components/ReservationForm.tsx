'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate, getTodayString, addDays } from '@/lib/utils'

const reservationSchema = z.object({
    customerName: z.string().min(2, 'Name must be at least 2 characters'),
    customerEmail: z.string().email('Invalid email address'),
    customerPhone: z.string().optional(),
    partySize: z.number().min(1).max(20),
    date: z.string().min(1, 'Date is required'),
    time: z.string().min(1, 'Time is required'),
    specialRequests: z.string().optional(),
})

type ReservationFormData = z.infer<typeof reservationSchema>

interface Config {
    hours: {
        minPartySize: number
        maxPartySize: number
        bookingHorizonDays: number
        week: {
            [key: string]: {
                isOpen: boolean
                openTime?: string
                closeTime?: string
            }
        }
    }
    booking: {
        requirePhone: boolean
        consentLabel: string
    }
}

export default function ReservationForm() {
    const [config, setConfig] = useState<Config | null>(null)
    const [loading, setLoading] = useState(true)
    const [availableSlots, setAvailableSlots] = useState<string[]>([])
    const [loadingSlots, setLoadingSlots] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<ReservationFormData>({
        resolver: zodResolver(reservationSchema),
    })

    const watchedDate = watch('date')
    const watchedPartySize = watch('partySize')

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

    useEffect(() => {
        if (watchedDate && watchedPartySize && config) {
            setLoadingSlots(true)
            fetch(`/api/availability?date=${watchedDate}&partySize=${watchedPartySize}`)
                .then(res => res.json())
                .then(data => {
                    if (data.ok) {
                        setAvailableSlots(data.data.slots)
                    } else {
                        setAvailableSlots([])
                    }
                    setLoadingSlots(false)
                })
                .catch(() => {
                    setAvailableSlots([])
                    setLoadingSlots(false)
                })
        }
    }, [watchedDate, watchedPartySize, config])

    const generateDateOptions = () => {
        if (!config) return []

        const options = []
        const today = getTodayString()
        const maxDate = addDays(today, config.hours.bookingHorizonDays)

        for (let i = 0; i < config.hours.bookingHorizonDays; i++) {
            const date = addDays(today, i)
            const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase()
            const daySchedule = config.hours.week[dayName]

            if (daySchedule.isOpen) {
                options.push({
                    value: date,
                    label: formatDate(date),
                })
            }
        }

        return options
    }

    const onSubmit = async (data: ReservationFormData) => {
        if (!config) return

        setSubmitting(true)

        try {
            const response = await fetch('/api/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            const result = await response.json()

            if (result.ok) {
                setSuccess(true)
                // Reset form
                setValue('customerName', '')
                setValue('customerEmail', '')
                setValue('customerPhone', '')
                setValue('partySize', 1)
                setValue('date', '')
                setValue('time', '')
                setValue('specialRequests', '')
            } else {
                alert(result.error?.message || 'Failed to create reservation')
            }
        } catch (error) {
            alert('Failed to create reservation')
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <section id="reservation" className="py-20 bg-orange-50">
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

    if (success) {
        return (
            <section id="reservation" className="py-20 bg-orange-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center">
                        <Card>
                            <CardContent className="p-8">
                                <div className="text-green-600 text-6xl mb-4">✓</div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">Reservation Submitted!</h2>
                                <p className="text-lg text-gray-600 mb-6">
                                    Thank you for your reservation request. We will contact you shortly to confirm your table.
                                </p>
                                <Button
                                    onClick={() => setSuccess(false)}
                                    className="bg-orange-600 hover:bg-orange-700"
                                >
                                    Make Another Reservation
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section id="reservation" className="py-20 bg-orange-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Make a Reservation</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Book your table at Salsabil and enjoy our authentic Middle Eastern cuisine
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-2xl text-center">Reservation Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="customerName">Full Name *</Label>
                                        <Input
                                            id="customerName"
                                            data-testid="customer-name"
                                            {...register('customerName')}
                                            className={errors.customerName ? 'border-red-500' : ''}
                                        />
                                        {errors.customerName && (
                                            <p className="text-red-500 text-sm mt-1">{errors.customerName.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="customerEmail">Email *</Label>
                                        <Input
                                            id="customerEmail"
                                            data-testid="customer-email"
                                            type="email"
                                            {...register('customerEmail')}
                                            className={errors.customerEmail ? 'border-red-500' : ''}
                                        />
                                        {errors.customerEmail && (
                                            <p className="text-red-500 text-sm mt-1">{errors.customerEmail.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="customerPhone">
                                        Phone Number {config.booking.requirePhone ? '*' : ''}
                                    </Label>
                                    <Input
                                        id="customerPhone"
                                        data-testid="customer-phone"
                                        type="tel"
                                        {...register('customerPhone')}
                                        className={errors.customerPhone ? 'border-red-500' : ''}
                                    />
                                    {errors.customerPhone && (
                                        <p className="text-red-500 text-sm mt-1">{errors.customerPhone.message}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="partySize">Party Size *</Label>
                                        <Select
                                            onValueChange={(value) => setValue('partySize', parseInt(value))}
                                        >
                                            <SelectTrigger data-testid="party-size">
                                                <SelectValue placeholder="Select party size" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {Array.from({ length: config.hours.maxPartySize - config.hours.minPartySize + 1 }, (_, i) => {
                                                    const size = config.hours.minPartySize + i
                                                    return (
                                                        <SelectItem key={size} value={size.toString()}>
                                                            {size} {size === 1 ? 'person' : 'people'}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>
                                        {errors.partySize && (
                                            <p className="text-red-500 text-sm mt-1">{errors.partySize.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label htmlFor="date">Date *</Label>
                                        <Select
                                            onValueChange={(value) => setValue('date', value)}
                                        >
                                            <SelectTrigger data-testid="date">
                                                <SelectValue placeholder="Select date" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {generateDateOptions().map((option) => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.date && (
                                            <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="time">Time *</Label>
                                    <Select
                                        onValueChange={(value) => setValue('time', value)}
                                        disabled={!watchedDate || loadingSlots}
                                    >
                                        <SelectTrigger data-testid="time">
                                            <SelectValue placeholder={loadingSlots ? 'Loading...' : 'Select time'} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {availableSlots.map((slot) => (
                                                <SelectItem key={slot} value={slot} data-testid="time-option">
                                                    {slot}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.time && (
                                        <p className="text-red-500 text-sm mt-1">{errors.time.message}</p>
                                    )}
                                    {availableSlots.length === 0 && watchedDate && !loadingSlots && (
                                        <p className="text-orange-600 text-sm mt-1">No available slots for this date</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor="specialRequests">Special Requests</Label>
                                    <Textarea
                                        id="specialRequests"
                                        data-testid="special-requests"
                                        {...register('specialRequests')}
                                        placeholder="Any special dietary requirements or requests?"
                                        rows={3}
                                    />
                                </div>

                                <div className="flex items-start space-x-2">
                                    <input
                                        type="checkbox"
                                        id="consent"
                                        data-testid="consent"
                                        required
                                        className="mt-1"
                                    />
                                    <Label htmlFor="consent" className="text-sm text-gray-600">
                                        {config.booking.consentLabel}
                                    </Label>
                                </div>

                                <Button
                                    type="submit"
                                    data-testid="submit-reservation"
                                    className="w-full bg-orange-600 hover:bg-orange-700"
                                    disabled={submitting}
                                >
                                    {submitting ? 'Submitting...' : 'Submit Reservation'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
