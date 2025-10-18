'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SocialConfig } from '@/types/config'

interface SocialSettingsProps {
    config: SocialConfig
    onChange: (data: Partial<SocialConfig>) => void
}

export default function SocialSettings({ config, onChange }: SocialSettingsProps) {
    const handleChange = (field: keyof SocialConfig, value: any) => {
        onChange({ [field]: value })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Social Media Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="facebook">Facebook URL</Label>
                        <Input
                            id="facebook"
                            value={config.facebook || ''}
                            onChange={(e) => handleChange('facebook', e.target.value || undefined)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="instagram">Instagram URL</Label>
                        <Input
                            id="instagram"
                            value={config.instagram || ''}
                            onChange={(e) => handleChange('instagram', e.target.value || undefined)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="twitter">Twitter URL</Label>
                        <Input
                            id="twitter"
                            value={config.twitter || ''}
                            onChange={(e) => handleChange('twitter', e.target.value || undefined)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="tiktok">TikTok URL</Label>
                        <Input
                            id="tiktok"
                            value={config.tiktok || ''}
                            onChange={(e) => handleChange('tiktok', e.target.value || undefined)}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

