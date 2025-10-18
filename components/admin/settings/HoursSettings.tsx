'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { HoursConfig } from '@/types/config'

interface HoursSettingsProps {
    config: HoursConfig
    onChange: (data: Partial<HoursConfig>) => void
}

export default function HoursSettings({ config, onChange }: HoursSettingsProps) {
    const handleChange = (field: keyof HoursConfig, value: any) => {
        onChange({ [field]: value })
    }

    const handleNestedChange = (parent: keyof HoursConfig, field: string, value: any) => {
        const parentValue = config[parent]
        if (typeof parentValue === 'object' && parentValue !== null) {
            onChange({
                [parent]: {
                    ...parentValue,
                    [field]: value,
                },
            })
        } else {
            onChange({
                [parent]: {
                    [field]: value,
                },
            })
        }
    }

    const handleDayChange = (day: string, field: string, value: any) => {
        onChange({
            week: {
                ...config.week,
                [day]: {
                    ...config.week[day as keyof typeof config.week],
                    [field]: value,
                },
            },
        })
    }

    const weekdays = [
        { key: 'monday', label: 'Monday' },
        { key: 'tuesday', label: 'Tuesday' },
        { key: 'wednesday', label: 'Wednesday' },
        { key: 'thursday', label: 'Thursday' },
        { key: 'friday', label: 'Friday' },
        { key: 'saturday', label: 'Saturday' },
        { key: 'sunday', label: 'Sunday' },
    ]

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Booking Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="slotMinutes">Slot Duration (minutes)</Label>
                            <Input
                                id="slotMinutes"
                                type="number"
                                value={config.slotMinutes}
                                onChange={(e) => handleChange('slotMinutes', parseInt(e.target.value))}
                            />
                        </div>

                        <div>
                            <Label htmlFor="defaultDurationMinutes">Default Duration (minutes)</Label>
                            <Input
                                id="defaultDurationMinutes"
                                type="number"
                                value={config.defaultDurationMinutes}
                                onChange={(e) => handleChange('defaultDurationMinutes', parseInt(e.target.value))}
                            />
                        </div>

                        <div>
                            <Label htmlFor="bookingHorizonDays">Booking Horizon (days)</Label>
                            <Input
                                id="bookingHorizonDays"
                                type="number"
                                value={config.bookingHorizonDays}
                                onChange={(e) => handleChange('bookingHorizonDays', parseInt(e.target.value))}
                            />
                        </div>

                        <div>
                            <Label htmlFor="minPartySize">Min Party Size</Label>
                            <Input
                                id="minPartySize"
                                type="number"
                                value={config.minPartySize}
                                onChange={(e) => handleChange('minPartySize', parseInt(e.target.value))}
                            />
                        </div>

                        <div>
                            <Label htmlFor="maxPartySize">Max Party Size</Label>
                            <Input
                                id="maxPartySize"
                                type="number"
                                value={config.maxPartySize}
                                onChange={(e) => handleChange('maxPartySize', parseInt(e.target.value))}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Weekly Schedule</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {weekdays.map((day) => {
                        const dayConfig = config.week[day.key as keyof typeof config.week]
                        return (
                            <div key={day.key} className="border rounded-lg p-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-medium">{day.label}</h4>
                                    <div className="flex items-center space-x-2">
                                        <Switch
                                            checked={dayConfig.isOpen}
                                            onCheckedChange={(checked) => handleDayChange(day.key, 'isOpen', checked)}
                                        />
                                        <Label>{dayConfig.isOpen ? 'Open' : 'Closed'}</Label>
                                    </div>
                                </div>

                                {dayConfig.isOpen && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor={`${day.key}-open`}>Open Time</Label>
                                            <Input
                                                id={`${day.key}-open`}
                                                type="time"
                                                value={dayConfig.openTime || ''}
                                                onChange={(e) => handleDayChange(day.key, 'openTime', e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <Label htmlFor={`${day.key}-close`}>Close Time</Label>
                                            <Input
                                                id={`${day.key}-close`}
                                                type="time"
                                                value={dayConfig.closeTime || ''}
                                                onChange={(e) => handleDayChange(day.key, 'closeTime', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Closed Dates</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {config.closedDates.map((date, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <Input
                                    type="date"
                                    value={date}
                                    onChange={(e) => {
                                        const newDates = [...config.closedDates]
                                        newDates[index] = e.target.value
                                        onChange({ closedDates: newDates })
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        const newDates = config.closedDates.filter((_, i) => i !== index)
                                        onChange({ closedDates: newDates })
                                    }}
                                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={() => {
                                const newDates = [...config.closedDates, '']
                                onChange({ closedDates: newDates })
                            }}
                            className="px-4 py-2 border border-dashed border-gray-300 rounded text-gray-600 hover:bg-gray-50"
                        >
                            + Add Closed Date
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

