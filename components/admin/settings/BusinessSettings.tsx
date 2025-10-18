'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { BusinessConfig } from '@/types/config'

interface BusinessSettingsProps {
    config: BusinessConfig
    onChange: (data: Partial<BusinessConfig>) => void
}

export default function BusinessSettings({ config, onChange }: BusinessSettingsProps) {
    const handleChange = (field: keyof BusinessConfig, value: any) => {
        onChange({ [field]: value })
    }

    const handleNestedChange = (parent: keyof BusinessConfig, field: string, value: any) => {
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

    const handleCuisineChange = (index: number, value: string) => {
        const newCuisine = [...config.cuisine]
        newCuisine[index] = value
        onChange({ cuisine: newCuisine })
    }

    const addCuisine = () => {
        onChange({ cuisine: [...config.cuisine, ''] })
    }

    const removeCuisine = (index: number) => {
        const newCuisine = config.cuisine.filter((_, i) => i !== index)
        onChange({ cuisine: newCuisine })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                            id="phone"
                            value={config.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            value={config.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="street">Street Address</Label>
                        <Input
                            id="street"
                            value={config.address.street}
                            onChange={(e) => handleNestedChange('address', 'street', e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                                id="city"
                                value={config.address.city}
                                onChange={(e) => handleNestedChange('address', 'city', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="postalCode">Postal Code</Label>
                            <Input
                                id="postalCode"
                                value={config.address.postalCode}
                                onChange={(e) => handleNestedChange('address', 'postalCode', e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="country">Country</Label>
                        <Input
                            id="country"
                            value={config.address.country}
                            onChange={(e) => handleNestedChange('address', 'country', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Business Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="timezone">Timezone</Label>
                        <Input
                            id="timezone"
                            value={config.timezone}
                            onChange={(e) => handleChange('timezone', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="currency">Currency</Label>
                        <Input
                            id="currency"
                            value={config.currency}
                            onChange={(e) => handleChange('currency', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="googleMapsUrl">Google Maps URL</Label>
                        <Input
                            id="googleMapsUrl"
                            value={config.googleMapsUrl}
                            onChange={(e) => handleChange('googleMapsUrl', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Cuisine Types</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {config.cuisine.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <Input
                                value={item}
                                onChange={(e) => handleCuisineChange(index, e.target.value)}
                                placeholder="Enter cuisine type"
                            />
                            <button
                                type="button"
                                onClick={() => removeCuisine(index)}
                                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded"
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addCuisine}
                        className="px-4 py-2 border border-dashed border-gray-300 rounded text-gray-600 hover:bg-gray-50"
                    >
                        + Add Cuisine Type
                    </button>
                </CardContent>
            </Card>
        </div>
    )
}

