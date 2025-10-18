'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { GalleryConfig, GalleryImage } from '@/types/config'

interface GallerySettingsProps {
    config: GalleryConfig
    onChange: (data: Partial<GalleryConfig>) => void
}

export default function GallerySettings({ config, onChange }: GallerySettingsProps) {
    const handleImageChange = (index: number, field: keyof GalleryImage, value: any) => {
        const newImages = [...config.images]
        newImages[index] = { ...newImages[index], [field]: value }
        onChange({ images: newImages })
    }

    const addImage = () => {
        const newImage: GalleryImage = {
            id: Date.now().toString(),
            src: '',
            alt: '',
            caption: ''
        }
        onChange({ images: [...config.images, newImage] })
    }

    const removeImage = (index: number) => {
        const newImages = config.images.filter((_, i) => i !== index)
        onChange({ images: newImages })
    }

    return (
        <div className="space-y-6">
            {config.images.map((image, index) => (
                <Card key={image.id}>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Image {index + 1}</CardTitle>
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => removeImage(index)}
                            >
                                Remove
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor={`image-${index}-src`}>Image URL</Label>
                            <Input
                                id={`image-${index}-src`}
                                value={image.src}
                                onChange={(e) => handleImageChange(index, 'src', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor={`image-${index}-alt`}>Alt Text</Label>
                            <Input
                                id={`image-${index}-alt`}
                                value={image.alt}
                                onChange={(e) => handleImageChange(index, 'alt', e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor={`image-${index}-caption`}>Caption (optional)</Label>
                            <Input
                                id={`image-${index}-caption`}
                                value={image.caption || ''}
                                onChange={(e) => handleImageChange(index, 'caption', e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>
            ))}

            <Button onClick={addImage} className="w-full">
                Add New Image
            </Button>
        </div>
    )
}

