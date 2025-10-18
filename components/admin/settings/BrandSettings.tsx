'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { BrandConfig } from '@/types/config'

interface BrandSettingsProps {
    config: BrandConfig
    onChange: (data: Partial<BrandConfig>) => void
}

export default function BrandSettings({ config, onChange }: BrandSettingsProps) {
    const handleChange = (field: keyof BrandConfig, value: any) => {
        onChange({ [field]: value })
    }

    const handleNestedChange = (parent: keyof BrandConfig, field: string, value: any) => {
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

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="name">Restaurant Name</Label>
                        <Input
                            id="name"
                            value={config.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="tagline">Tagline</Label>
                        <Input
                            id="tagline"
                            value={config.tagline}
                            onChange={(e) => handleChange('tagline', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="logoAlt">Logo Alt Text</Label>
                        <Input
                            id="logoAlt"
                            value={config.logoAlt}
                            onChange={(e) => handleChange('logoAlt', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Colors</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="primary">Primary Color</Label>
                            <Input
                                id="primary"
                                type="color"
                                value={config.colors.primary}
                                onChange={(e) => handleNestedChange('colors', 'primary', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="secondary">Secondary Color</Label>
                            <Input
                                id="secondary"
                                type="color"
                                value={config.colors.secondary}
                                onChange={(e) => handleNestedChange('colors', 'secondary', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="accent">Accent Color</Label>
                            <Input
                                id="accent"
                                type="color"
                                value={config.colors.accent}
                                onChange={(e) => handleNestedChange('colors', 'accent', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="background">Background Color</Label>
                            <Input
                                id="background"
                                type="color"
                                value={config.colors.background}
                                onChange={(e) => handleNestedChange('colors', 'background', e.target.value)}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Fonts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="headingFont">Heading Font</Label>
                        <Input
                            id="headingFont"
                            value={config.fonts.heading}
                            onChange={(e) => handleNestedChange('fonts', 'heading', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="bodyFont">Body Font</Label>
                        <Input
                            id="bodyFont"
                            value={config.fonts.body}
                            onChange={(e) => handleNestedChange('fonts', 'body', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Hero Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="heroTitle">Hero Title</Label>
                        <Input
                            id="heroTitle"
                            value={config.hero.title}
                            onChange={(e) => handleNestedChange('hero', 'title', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                        <Textarea
                            id="heroSubtitle"
                            value={config.hero.subtitle}
                            onChange={(e) => handleNestedChange('hero', 'subtitle', e.target.value)}
                            rows={3}
                        />
                    </div>

                    <div>
                        <Label htmlFor="heroImage">Hero Image URL</Label>
                        <Input
                            id="heroImage"
                            value={config.hero.imagePath}
                            onChange={(e) => handleNestedChange('hero', 'imagePath', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

