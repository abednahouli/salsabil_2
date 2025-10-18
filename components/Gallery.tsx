'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'

interface GalleryImage {
    id: string
    src: string
    alt: string
    caption?: string
}

interface Config {
    gallery: {
        images: GalleryImage[]
    }
}

export default function Gallery() {
    const [config, setConfig] = useState<Config | null>(null)
    const [loading, setLoading] = useState(true)
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

    useEffect(() => {
        fetch('/api/config')
            .then(res => res.json())
            .then(data => {
                if (data.ok) {
                    setConfig(data.data)
                }
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [])

    if (loading) {
        return (
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                    </div>
                </div>
            </section>
        )
    }

    if (!config || config.gallery.images.length === 0) {
        return null
    }

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Gallery</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Take a look at our restaurant and delicious food
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {config.gallery.images.map((image) => (
                        <Dialog key={image.id}>
                            <DialogTrigger asChild>
                                <div
                                    className="relative aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover"
                                    />
                                    {image.caption && (
                                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4">
                                            <p className="text-sm font-medium">{image.caption}</p>
                                        </div>
                                    )}
                                </div>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl">
                                <div className="relative aspect-video">
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover rounded-lg"
                                    />
                                </div>
                                {image.caption && (
                                    <p className="text-center text-gray-600 mt-4">{image.caption}</p>
                                )}
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
            </div>
        </section>
    )
}

