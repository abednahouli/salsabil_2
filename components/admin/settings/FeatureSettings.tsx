'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FeatureConfig } from '@/types/config'

interface FeatureSettingsProps {
    config: FeatureConfig
    onChange: (data: Partial<FeatureConfig>) => void
}

export default function FeatureSettings({ config, onChange }: FeatureSettingsProps) {
    const handleChange = (field: keyof FeatureConfig, value: any) => {
        onChange({ [field]: value })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Feature Flags</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="newsletterStorage">Newsletter Storage</Label>
                        <Select
                            value={config.newsletterStorage}
                            onValueChange={(value) => handleChange('newsletterStorage', value)}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="local">Local Storage</SelectItem>
                                <SelectItem value="firestore">Firestore</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={config.turnstileEnabled}
                            onCheckedChange={(checked) => handleChange('turnstileEnabled', checked)}
                        />
                        <Label>Enable Turnstile CAPTCHA</Label>
                    </div>

                    <div>
                        <Label htmlFor="rateLimitTokens">Rate Limit Tokens</Label>
                        <Input
                            id="rateLimitTokens"
                            type="number"
                            value={config.rateLimitTokens}
                            onChange={(e) => handleChange('rateLimitTokens', parseInt(e.target.value))}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

