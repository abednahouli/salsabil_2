'use client'

import { useState, useEffect } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Save, Upload, Download, RotateCcw, Eye } from 'lucide-react'
import BrandSettings from '@/components/admin/settings/BrandSettings'
import BusinessSettings from '@/components/admin/settings/BusinessSettings'
import HoursSettings from '@/components/admin/settings/HoursSettings'
import BookingSettings from '@/components/admin/settings/BookingSettings'
import MenuSettings from '@/components/admin/settings/MenuSettings'
import GallerySettings from '@/components/admin/settings/GallerySettings'
import SeoSettings from '@/components/admin/settings/SeoSettings'
import SocialSettings from '@/components/admin/settings/SocialSettings'
import LegalSettings from '@/components/admin/settings/LegalSettings'
import FeatureSettings from '@/components/admin/settings/FeatureSettings'
import { SiteConfig } from '@/types/config'

export default function AdminSettings() {
    const [config, setConfig] = useState<SiteConfig | null>(null)
    const [draft, setDraft] = useState<SiteConfig | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [publishing, setPublishing] = useState(false)
    const [activeTab, setActiveTab] = useState('brand')

    // Check for tab parameter in URL
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search)
        const tab = urlParams.get('tab')
        if (tab && ['brand', 'business', 'hours', 'booking', 'menu', 'gallery', 'seo', 'social', 'legal', 'features'].includes(tab)) {
            setActiveTab(tab)
        }
    }, [])

    useEffect(() => {
        fetchSettings()
    }, [])

    const fetchSettings = async () => {
        try {
            const response = await fetch('/api/admin/settings')
            const data = await response.json()

            if (data.ok) {
                setConfig(data.data.merged)
                setDraft(data.data.draft || data.data.merged)
            }
        } catch (error) {
            console.error('Failed to fetch settings:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSaveDraft = async () => {
        if (!draft) return

        setSaving(true)
        try {
            const response = await fetch('/api/admin/settings/draft', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(draft),
            })

            const data = await response.json()
            if (data.ok) {
                alert('Draft saved successfully!')
            } else {
                alert('Failed to save draft: ' + data.error?.message)
            }
        } catch (error) {
            alert('Failed to save draft')
        } finally {
            setSaving(false)
        }
    }

    const handlePublish = async () => {
        if (!draft) return

        setPublishing(true)
        try {
            const response = await fetch('/api/admin/settings/publish', {
                method: 'POST',
            })

            const data = await response.json()
            if (data.ok) {
                alert('Settings published successfully!')
                fetchSettings() // Refresh settings
            } else {
                alert('Failed to publish: ' + data.error?.message)
            }
        } catch (error) {
            alert('Failed to publish settings')
        } finally {
            setPublishing(false)
        }
    }

    const handleDiscardDraft = () => {
        if (confirm('Are you sure you want to discard all draft changes?')) {
            setDraft(config)
        }
    }

    const handleExport = () => {
        if (!draft) return

        const dataStr = JSON.stringify(draft, null, 2)
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)

        const exportFileDefaultName = 'salsabil-settings.json'

        const linkElement = document.createElement('a')
        linkElement.setAttribute('href', dataUri)
        linkElement.setAttribute('download', exportFileDefaultName)
        linkElement.click()
    }

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (e) => {
            try {
                const importedConfig = JSON.parse(e.target?.result as string)
                setDraft(importedConfig)
                alert('Settings imported successfully!')
            } catch (error) {
                alert('Invalid JSON file')
            }
        }
        reader.readAsText(file)
    }

    const updateDraft = (section: keyof SiteConfig, data: any) => {
        if (!draft) return
        setDraft({
            ...draft,
            [section]: {
                ...draft[section],
                ...data,
            },
        })
    }

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="h-64 bg-gray-200 rounded"></div>
                </div>
            </div>
        )
    }

    if (!config || !draft) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings Not Found</h2>
                <p className="text-gray-600">Unable to load settings configuration.</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                    <p className="text-gray-600">Manage your restaurant configuration</p>
                </div>

                <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-green-600 border-green-600">
                        Draft Available
                    </Badge>
                    <Button variant="outline" onClick={handleDiscardDraft}>
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Discard
                    </Button>
                    <Button onClick={handleSaveDraft} disabled={saving}>
                        <Save className="h-4 w-4 mr-2" />
                        {saving ? 'Saving...' : 'Save Draft'}
                    </Button>
                    <Button onClick={handlePublish} disabled={publishing} className="bg-orange-600 hover:bg-orange-700">
                        <Eye className="h-4 w-4 mr-2" />
                        {publishing ? 'Publishing...' : 'Publish'}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        <TabsList className="grid w-full grid-cols-5">
                            <TabsTrigger value="brand">Brand</TabsTrigger>
                            <TabsTrigger value="business">Business</TabsTrigger>
                            <TabsTrigger value="hours">Hours</TabsTrigger>
                            <TabsTrigger value="booking">Booking</TabsTrigger>
                            <TabsTrigger value="menu">Menu</TabsTrigger>
                        </TabsList>

                        <TabsContent value="brand">
                            <BrandSettings
                                config={draft.brand}
                                onChange={(data) => updateDraft('brand', data)}
                            />
                        </TabsContent>

                        <TabsContent value="business">
                            <BusinessSettings
                                config={draft.business}
                                onChange={(data) => updateDraft('business', data)}
                            />
                        </TabsContent>

                        <TabsContent value="hours">
                            <HoursSettings
                                config={draft.hours}
                                onChange={(data) => updateDraft('hours', data)}
                            />
                        </TabsContent>

                        <TabsContent value="booking">
                            <BookingSettings
                                config={draft.booking}
                                onChange={(data) => updateDraft('booking', data)}
                            />
                        </TabsContent>

                        <TabsContent value="menu">
                            <MenuSettings
                                config={draft.menu}
                                onChange={(data) => updateDraft('menu', data)}
                            />
                        </TabsContent>
                    </Tabs>

                    <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
                        <TabsList className="grid w-full grid-cols-5">
                            <TabsTrigger value="gallery">Gallery</TabsTrigger>
                            <TabsTrigger value="seo">SEO</TabsTrigger>
                            <TabsTrigger value="social">Social</TabsTrigger>
                            <TabsTrigger value="legal">Legal</TabsTrigger>
                            <TabsTrigger value="features">Features</TabsTrigger>
                        </TabsList>

                        <TabsContent value="gallery">
                            <GallerySettings
                                config={draft.gallery}
                                onChange={(data) => updateDraft('gallery', data)}
                            />
                        </TabsContent>

                        <TabsContent value="seo">
                            <SeoSettings
                                config={draft.seo}
                                onChange={(data) => updateDraft('seo', data)}
                            />
                        </TabsContent>

                        <TabsContent value="social">
                            <SocialSettings
                                config={draft.social}
                                onChange={(data) => updateDraft('social', data)}
                            />
                        </TabsContent>

                        <TabsContent value="legal">
                            <LegalSettings
                                config={draft.legal}
                                onChange={(data) => updateDraft('legal', data)}
                            />
                        </TabsContent>

                        <TabsContent value="features">
                            <FeatureSettings
                                config={draft.features}
                                onChange={(data) => updateDraft('features', data)}
                            />
                        </TabsContent>
                    </Tabs>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Button variant="outline" className="w-full" onClick={handleExport}>
                                <Download className="h-4 w-4 mr-2" />
                                Export JSON
                            </Button>

                            <div>
                                <input
                                    type="file"
                                    accept=".json"
                                    onChange={handleImport}
                                    className="hidden"
                                    id="import-file"
                                />
                                <Button variant="outline" className="w-full" asChild>
                                    <label htmlFor="import-file">
                                        <Upload className="h-4 w-4 mr-2" />
                                        Import JSON
                                    </label>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>JSON Preview</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
                                {JSON.stringify(draft, null, 2)}
                            </pre>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

