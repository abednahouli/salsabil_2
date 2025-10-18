import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email'
import { ApiResponse } from '@/types/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'MISSING_FIELDS',
          message: 'All fields are required',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'INVALID_EMAIL',
          message: 'Invalid email address',
        },
      }
      return NextResponse.json(response, { status: 400 })
    }

    // Send email to admin
    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Contact Form - Salsabil</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #D97706; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
          .message { background: white; padding: 15px; border-radius: 5px; margin: 15px 0; white-space: pre-wrap; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>New Contact Form Submission</h1>
        </div>
        <div class="content">
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div class="message">${message}</div>
        </div>
      </body>
      </html>
    `

    const result = await sendEmail({
      to: process.env.ADMIN_EMAIL || 'salsabil.2-salim@web.de',
      subject: `Contact Form: ${subject}`,
      html: emailHTML,
    })

    if (!result.success) {
      const response: ApiResponse = {
        ok: false,
        error: {
          code: 'EMAIL_ERROR',
          message: 'Failed to send email',
        },
      }
      return NextResponse.json(response, { status: 500 })
    }

    const response: ApiResponse = {
      ok: true,
      data: { message: 'Message sent successfully' },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error processing contact form:', error)
    
    const response: ApiResponse = {
      ok: false,
      error: {
        code: 'CONTACT_ERROR',
        message: 'Failed to process contact form',
      },
    }
    return NextResponse.json(response, { status: 500 })
  }
}

