'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SeoConfig } from '@/types/config'

interface SeoSettingsProps {
    config: SeoConfig
    onChange: (data: Partial<SeoConfig>) => void
}

export default function SeoSettings({ config, onChange }: SeoSettingsProps) {
    const handleChange = (field: keyof SeoConfig, value: any) => {
        onChange({ [field]: value })
    }

    const handleKeywordsChange = (value: string) => {
        const keywords = value.split(',').map(k => k.trim()).filter(k => k.length > 0)
        onChange({ keywords })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>SEO Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="title">Page Title</Label>
                        <Input
                            id="title"
                            value={config.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="description">Meta Description</Label>
                        <Textarea
                            id="description"
                            value={config.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            rows={3}
                        />
                    </div>

                    <div>
                        <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                        <Input
                            id="keywords"
                            value={config.keywords.join(', ')}
                            onChange={(e) => handleKeywordsChange(e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="ogImage">Open Graph Image URL</Label>
                        <Input
                            id="ogImage"
                            value={config.ogImage}
                            onChange={(e) => handleChange('ogImage', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

