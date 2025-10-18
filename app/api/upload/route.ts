import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('image') as File

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        // Validate file type
        if (!file.type.startsWith('image/')) {
            return NextResponse.json({ error: 'File must be an image' }, { status: 400 })
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json({ error: 'File size must be less than 5MB' }, { status: 400 })
        }

        // TODO: Implement actual file upload to cloud storage
        // For now, return a placeholder response
        return NextResponse.json({ 
            error: 'File upload service not configured yet. Please use image URLs for now.' 
        }, { status: 501 })

        // Example implementation for Cloudinary:
        // const cloudinary = require('cloudinary').v2
        // const result = await cloudinary.uploader.upload(file)
        // return NextResponse.json({ url: result.secure_url })

    } catch (error) {
        console.error('Upload error:', error)
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }
}
