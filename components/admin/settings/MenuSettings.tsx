'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Plus, Trash2, Copy, GripVertical, ArrowUp, ArrowDown, Upload, X } from 'lucide-react'
import Image from 'next/image'
import { MenuConfig, MenuSection, MenuItem } from '@/types/config'

interface MenuSettingsProps {
    config: MenuConfig
    onChange: (data: Partial<MenuConfig>) => void
}

export default function MenuSettings({ config, onChange }: MenuSettingsProps) {
    const [uploadingImages, setUploadingImages] = useState<{ [key: string]: boolean }>({})
    const [activeSection, setActiveSection] = useState(0)

    const handleFileUpload = async (sectionIndex: number, itemIndex: number, file: File) => {
        const itemId = `${sectionIndex}-${itemIndex}`
        setUploadingImages(prev => ({ ...prev, [itemId]: true }))

        try {
            // Create FormData for file upload
            const formData = new FormData()
            formData.append('image', file)

            // Upload to a file upload service (you can replace this with your preferred service)
            // For now, we'll convert to base64 and use as data URL
            const reader = new FileReader()
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string
                handleItemChange(sectionIndex, itemIndex, 'image', dataUrl)
                setUploadingImages(prev => ({ ...prev, [itemId]: false }))
            }
            reader.readAsDataURL(file)
        } catch (error) {
            console.error('Error uploading image:', error)
            setUploadingImages(prev => ({ ...prev, [itemId]: false }))
        }
    }

    const handleSectionChange = (index: number, field: keyof MenuSection, value: any) => {
        const newSections = [...config.sections]
        newSections[index] = { ...newSections[index], [field]: value }
        onChange({ sections: newSections })
    }

    const handleItemChange = (sectionIndex: number, itemIndex: number, field: keyof MenuItem, value: any) => {
        console.log('handleItemChange called:', { sectionIndex, itemIndex, field, value })
        const newSections = [...config.sections]
        newSections[sectionIndex].items[itemIndex] = { ...newSections[sectionIndex].items[itemIndex], [field]: value }
        console.log('Updated item:', newSections[sectionIndex].items[itemIndex])
        onChange({ sections: newSections })
    }

    const addSection = () => {
        const newSection: MenuSection = {
            id: Date.now().toString(),
            title: 'New Section',
            items: []
        }
        onChange({ sections: [...config.sections, newSection] })
    }

    const addItem = (sectionIndex: number) => {
        const newItem: MenuItem = {
            id: Date.now().toString(),
            name: 'New Item',
            description: '',
            price: 0,
            image: undefined,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: false,
            isSpicy: false,
        }
        const newSections = [...config.sections]
        newSections[sectionIndex].items.push(newItem)
        onChange({ sections: newSections })
    }

    const removeSection = (index: number) => {
        const newSections = config.sections.filter((_, i) => i !== index)
        onChange({ sections: newSections })
    }

    const removeItem = (sectionIndex: number, itemIndex: number) => {
        const newSections = [...config.sections]
        newSections[sectionIndex].items = newSections[sectionIndex].items.filter((_, i) => i !== itemIndex)
        onChange({ sections: newSections })
    }

    const copyItem = (sectionIndex: number, itemIndex: number) => {
        const newSections = [...config.sections]
        const originalItem = newSections[sectionIndex].items[itemIndex]
        const copiedItem: MenuItem = {
            ...originalItem,
            id: Date.now().toString(),
            name: originalItem.name + ' (Copy)'
        }
        newSections[sectionIndex].items.splice(itemIndex + 1, 0, copiedItem)
        onChange({ sections: newSections })
    }

    const moveItem = (sectionIndex: number, itemIndex: number, direction: 'up' | 'down') => {
        const newSections = [...config.sections]
        const items = newSections[sectionIndex].items
        const newIndex = direction === 'up' ? itemIndex - 1 : itemIndex + 1

        if (newIndex >= 0 && newIndex < items.length) {
            [items[itemIndex], items[newIndex]] = [items[newIndex], items[itemIndex]]
            onChange({ sections: newSections })
        }
    }

    const getDietaryBadges = (item: MenuItem) => {
        const badges = []
        if (item.isVegetarian) badges.push('Vegetarian')
        if (item.isVegan) badges.push('Vegan')
        if (item.isGlutenFree) badges.push('Gluten Free')
        if (item.isSpicy) badges.push('Spicy')
        return badges
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">Menu Configuration</h3>
                    <p className="text-sm text-gray-600">Manage your restaurant menu sections and items</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                        {config.sections.length} Sections
                    </Badge>
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                        {config.sections.reduce((total, section) => total + section.items.length, 0)} Items
                    </Badge>
                </div>
            </div>

            <Tabs value={activeSection.toString()} onValueChange={(value) => setActiveSection(parseInt(value))} className="w-full">
                <TabsList className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 mb-6 h-auto">
                    {config.sections.map((section, sectionIndex) => (
                        <TabsTrigger
                            key={section.id}
                            value={sectionIndex.toString()}
                            className="flex flex-col items-start p-3 min-h-[60px] justify-start"
                        >
                            <div className="font-medium text-sm">{section.title}</div>
                            <div className="text-xs text-gray-500 mt-1">{section.items.length} items</div>
                        </TabsTrigger>
                    ))}
                </TabsList>

                {config.sections.map((section, sectionIndex) => (
                    <TabsContent key={section.id} value={sectionIndex.toString()} className="space-y-6 mt-6">
                        <Card className="border-l-4 border-l-orange-500">
                            <CardHeader className="bg-gray-50">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <GripVertical className="h-5 w-5 text-gray-400" />
                                        <div>
                                            <CardTitle className="text-lg">{section.title}</CardTitle>
                                            <p className="text-sm text-gray-600">{section.items.length} items</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => addItem(sectionIndex)}
                                        >
                                            <Plus className="h-4 w-4 mr-1" />
                                            Add Item
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => removeSection(sectionIndex)}
                                        >
                                            <Trash2 className="h-4 w-4 mr-1" />
                                            Remove Section
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label htmlFor={`section-${sectionIndex}-title`}>Section Title</Label>
                                    <Input
                                        id={`section-${sectionIndex}-title`}
                                        value={section.title}
                                        onChange={(e) => handleSectionChange(sectionIndex, 'title', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium">Menu Items</h4>
                                        <Button
                                            size="sm"
                                            onClick={() => addItem(sectionIndex)}
                                            className="bg-orange-600 hover:bg-orange-700"
                                        >
                                            <Plus className="h-4 w-4 mr-1" />
                                            Add Item
                                        </Button>
                                    </div>

                                    {section.items.map((item, itemIndex) => (
                                        <div key={item.id} className="border rounded-lg p-4 space-y-4 bg-white shadow-sm mb-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <GripVertical className="h-4 w-4 text-gray-400" />
                                                    <div className="w-12 h-12 border rounded-lg overflow-hidden flex-shrink-0">
                                                        {item.image ? (
                                                            <Image
                                                                src={item.image}
                                                                alt={item.name}
                                                                width={48}
                                                                height={48}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => {
                                                                    e.currentTarget.style.display = 'none'
                                                                }}
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                                <svg
                                                                    className="w-6 h-6 text-gray-400"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    viewBox="0 0 24 24"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeWidth={1.5}
                                                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                                    />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h5 className="font-medium text-gray-900">{item.name || 'Untitled Item'}</h5>
                                                        <div className="flex items-center space-x-2 mt-1">
                                                            <span className="text-sm font-medium text-green-600">€{item.price.toFixed(2)}</span>
                                                            {getDietaryBadges(item).map((badge) => (
                                                                <Badge key={badge} variant="secondary" className="text-xs">
                                                                    {badge}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => moveItem(sectionIndex, itemIndex, 'up')}
                                                        disabled={itemIndex === 0}
                                                    >
                                                        <ArrowUp className="h-3 w-3" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => moveItem(sectionIndex, itemIndex, 'down')}
                                                        disabled={itemIndex === section.items.length - 1}
                                                    >
                                                        <ArrowDown className="h-3 w-3" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => copyItem(sectionIndex, itemIndex)}
                                                    >
                                                        <Copy className="h-3 w-3" />
                                                    </Button>
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => removeItem(sectionIndex, itemIndex)}
                                                    >
                                                        <Trash2 className="h-3 w-3" />
                                                    </Button>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor={`item-${sectionIndex}-${itemIndex}-name`}>Item Name</Label>
                                                    <Input
                                                        id={`item-${sectionIndex}-${itemIndex}-name`}
                                                        value={item.name}
                                                        onChange={(e) => handleItemChange(sectionIndex, itemIndex, 'name', e.target.value)}
                                                        placeholder="Enter item name"
                                                        className="font-medium"
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor={`item-${sectionIndex}-${itemIndex}-price`}>Price (€)</Label>
                                                    <div className="relative">
                                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">€</span>
                                                        <Input
                                                            id={`item-${sectionIndex}-${itemIndex}-price`}
                                                            type="number"
                                                            step="0.01"
                                                            min="0"
                                                            value={item.price}
                                                            onChange={(e) => handleItemChange(sectionIndex, itemIndex, 'price', parseFloat(e.target.value) || 0)}
                                                            className="pl-8"
                                                            placeholder="0.00"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <Label htmlFor={`item-${sectionIndex}-${itemIndex}-description`}>Description</Label>
                                                <Textarea
                                                    id={`item-${sectionIndex}-${itemIndex}-description`}
                                                    value={item.description}
                                                    onChange={(e) => handleItemChange(sectionIndex, itemIndex, 'description', e.target.value)}
                                                    rows={2}
                                                />
                                            </div>

                                            <div>
                                                <Label className="text-sm font-medium text-gray-700 mb-3 block">Item Image</Label>

                                                {/* Image Preview */}
                                                {item.image && (
                                                    <div className="mb-4">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <Label className="text-sm text-gray-600">Current Image:</Label>
                                                            <Button
                                                                type="button"
                                                                variant="destructive"
                                                                size="sm"
                                                                onClick={() => {
                                                                    console.log('Deleting image for item:', sectionIndex, itemIndex)
                                                                    handleItemChange(sectionIndex, itemIndex, 'image', undefined)
                                                                }}
                                                                className="h-6 px-2"
                                                            >
                                                                <X className="h-3 w-3 mr-1" />
                                                                Remove
                                                            </Button>
                                                        </div>
                                                        <div className="w-48 h-36 border rounded-lg overflow-hidden bg-gray-100">
                                                            {item.image ? (
                                                                <Image
                                                                    src={item.image}
                                                                    alt={item.name}
                                                                    width={192}
                                                                    height={144}
                                                                    className="w-full h-full object-cover"
                                                                    onError={(e) => {
                                                                        e.currentTarget.style.display = 'none'
                                                                    }}
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                                    <div className="text-center text-gray-500">
                                                                        <svg
                                                                            className="w-8 h-8 mx-auto mb-1 text-gray-400"
                                                                            fill="none"
                                                                            stroke="currentColor"
                                                                            viewBox="0 0 24 24"
                                                                        >
                                                                            <path
                                                                                strokeLinecap="round"
                                                                                strokeLinejoin="round"
                                                                                strokeWidth={1.5}
                                                                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                                            />
                                                                        </svg>
                                                                        <p className="text-xs font-medium">No Image</p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* File Upload */}
                                                <div className="space-y-3">
                                                    <div>
                                                        <Label htmlFor={`item-${sectionIndex}-${itemIndex}-file`} className="text-sm font-medium">
                                                            Upload Image
                                                        </Label>
                                                        <div className="mt-1">
                                                            <input
                                                                id={`item-${sectionIndex}-${itemIndex}-file`}
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={(e) => {
                                                                    const file = e.target.files?.[0]
                                                                    if (file) {
                                                                        handleFileUpload(sectionIndex, itemIndex, file)
                                                                    }
                                                                }}
                                                                className="hidden"
                                                            />
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                onClick={() => document.getElementById(`item-${sectionIndex}-${itemIndex}-file`)?.click()}
                                                                disabled={uploadingImages[`${sectionIndex}-${itemIndex}`]}
                                                                className="w-full"
                                                            >
                                                                {uploadingImages[`${sectionIndex}-${itemIndex}`] ? (
                                                                    <>
                                                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                                                                        Uploading...
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Upload className="h-4 w-4 mr-2" />
                                                                        Choose File
                                                                    </>
                                                                )}
                                                            </Button>
                                                        </div>
                                                    </div>

                                                    {/* URL Input */}
                                                    <div>
                                                        <div className="flex items-center justify-between mb-1">
                                                            <Label htmlFor={`item-${sectionIndex}-${itemIndex}-image`} className="text-sm font-medium">
                                                                Or enter image URL
                                                            </Label>
                                                            {item.image && (
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() => {
                                                                        console.log('Clearing image URL for item:', sectionIndex, itemIndex)
                                                                        handleItemChange(sectionIndex, itemIndex, 'image', undefined)
                                                                    }}
                                                                    className="h-6 px-2 text-red-600 hover:text-red-700"
                                                                >
                                                                    <X className="h-3 w-3 mr-1" />
                                                                    Clear
                                                                </Button>
                                                            )}
                                                        </div>
                                                        <Input
                                                            id={`item-${sectionIndex}-${itemIndex}-image`}
                                                            value={item.image || ''}
                                                            onChange={(e) => handleItemChange(sectionIndex, itemIndex, 'image', e.target.value.trim() === '' ? undefined : e.target.value)}
                                                            placeholder="https://example.com/image.jpg"
                                                            type="url"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <Label className="text-sm font-medium text-gray-700 mb-3 block">Dietary Information</Label>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                                        <Switch
                                                            checked={item.isVegetarian}
                                                            onCheckedChange={(checked) => handleItemChange(sectionIndex, itemIndex, 'isVegetarian', checked)}
                                                        />
                                                        <div>
                                                            <Label className="text-sm font-medium">Vegetarian</Label>
                                                            <p className="text-xs text-gray-500">No meat</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                                        <Switch
                                                            checked={item.isVegan}
                                                            onCheckedChange={(checked) => handleItemChange(sectionIndex, itemIndex, 'isVegan', checked)}
                                                        />
                                                        <div>
                                                            <Label className="text-sm font-medium">Vegan</Label>
                                                            <p className="text-xs text-gray-500">No animal products</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                                        <Switch
                                                            checked={item.isGlutenFree}
                                                            onCheckedChange={(checked) => handleItemChange(sectionIndex, itemIndex, 'isGlutenFree', checked)}
                                                        />
                                                        <div>
                                                            <Label className="text-sm font-medium">Gluten Free</Label>
                                                            <p className="text-xs text-gray-500">No gluten</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                                        <Switch
                                                            checked={item.isSpicy}
                                                            onCheckedChange={(checked) => handleItemChange(sectionIndex, itemIndex, 'isSpicy', checked)}
                                                        />
                                                        <div>
                                                            <Label className="text-sm font-medium">Spicy</Label>
                                                            <p className="text-xs text-gray-500">Contains spices</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                ))}

                <Card className="border-dashed border-2 border-gray-300 hover:border-orange-400 transition-colors">
                    <CardContent className="p-6 text-center">
                        <Button
                            onClick={addSection}
                            variant="outline"
                            className="w-full h-12 text-lg border-dashed border-2 border-gray-300 hover:border-orange-400 hover:bg-orange-50"
                        >
                            <Plus className="h-5 w-5 mr-2" />
                            Add New Menu Section
                        </Button>
                        <p className="text-sm text-gray-500 mt-2">Create a new category for your menu items</p>
                    </CardContent>
                </Card>
            </Tabs>
        </div>
    )
}