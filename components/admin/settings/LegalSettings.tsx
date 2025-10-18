'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LegalConfig } from '@/types/config'

interface LegalSettingsProps {
    config: LegalConfig
    onChange: (data: Partial<LegalConfig>) => void
}

export default function LegalSettings({ config, onChange }: LegalSettingsProps) {
    const handleChange = (field: keyof LegalConfig, value: any) => {
        onChange({ [field]: value })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Legal Pages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="privacyPolicy">Privacy Policy URL</Label>
                        <Input
                            id="privacyPolicy"
                            value={config.privacyPolicy || ''}
                            onChange={(e) => handleChange('privacyPolicy', e.target.value || undefined)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="termsOfService">Terms of Service URL</Label>
                        <Input
                            id="termsOfService"
                            value={config.termsOfService || ''}
                            onChange={(e) => handleChange('termsOfService', e.target.value || undefined)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="imprint">Imprint URL</Label>
                        <Input
                            id="imprint"
                            value={config.imprint || ''}
                            onChange={(e) => handleChange('imprint', e.target.value || undefined)}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

