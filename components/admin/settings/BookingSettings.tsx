'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { BookingConfig } from '@/types/config'

interface BookingSettingsProps {
    config: BookingConfig
    onChange: (data: Partial<BookingConfig>) => void
}

export default function BookingSettings({ config, onChange }: BookingSettingsProps) {
    const handleChange = (field: keyof BookingConfig, value: any) => {
        onChange({ [field]: value })
    }

    const handleNestedChange = (parent: keyof BookingConfig, field: string, value: any) => {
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
                    <CardTitle>Booking Rules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={config.allowJoinTables}
                            onCheckedChange={(checked) => handleChange('allowJoinTables', checked)}
                        />
                        <Label>Allow joining reservations for larger parties</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={config.requirePhone}
                            onCheckedChange={(checked) => handleChange('requirePhone', checked)}
                        />
                        <Label>Require phone number for reservations</Label>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Consent & Legal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="consentLabel">Consent Label</Label>
                        <Textarea
                            id="consentLabel"
                            value={config.consentLabel}
                            onChange={(e) => handleChange('consentLabel', e.target.value)}
                            rows={3}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Email Templates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="pendingSubject">Pending Email Subject</Label>
                        <Input
                            id="pendingSubject"
                            value={config.emailTemplates.pending}
                            onChange={(e) => handleNestedChange('emailTemplates', 'pending', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="confirmedSubject">Confirmed Email Subject</Label>
                        <Input
                            id="confirmedSubject"
                            value={config.emailTemplates.confirmed}
                            onChange={(e) => handleNestedChange('emailTemplates', 'confirmed', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="cancelledSubject">Cancelled Email Subject</Label>
                        <Input
                            id="cancelledSubject"
                            value={config.emailTemplates.cancelled}
                            onChange={(e) => handleNestedChange('emailTemplates', 'cancelled', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="adminSubject">Admin Notification Subject</Label>
                        <Input
                            id="adminSubject"
                            value={config.emailTemplates.adminNotification}
                            onChange={(e) => handleNestedChange('emailTemplates', 'adminNotification', e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

