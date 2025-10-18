import nodemailer from 'nodemailer'
import { Reservation } from '@/types/config'

let transporter: nodemailer.Transporter | null = null

function getTransporter() {
  if (transporter) {
    return transporter
  }

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  return transporter
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string
  subject: string
  html: string
  text?: string
}) {
  try {
    const mailTransporter = getTransporter()
    
    const info = await mailTransporter.sendMail({
      from: process.env.ADMIN_EMAIL,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''),
    })

    console.log('Email sent:', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Email error:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export function generateReservationEmailHTML(reservation: Reservation, type: 'pending' | 'confirmed' | 'cancelled') {
  const { customerName, customerEmail, partySize, date, time, code, specialRequests } = reservation
  
  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('de-DE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateStr))
  }

  const formatTime = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(':')
    return `${hours}:${minutes}`
  }

  const baseHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Reservation ${type === 'pending' ? 'Pending' : type === 'confirmed' ? 'Confirmed' : 'Cancelled'} - Salsabil</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #D97706; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        .reservation-details { background: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
        .button { display: inline-block; background: #D97706; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Salsabil</h1>
        <p>Authentic Falafel & Shawarma in Berlin</p>
      </div>
      <div class="content">
        <h2>Reservation ${type === 'pending' ? 'Pending' : type === 'confirmed' ? 'Confirmed' : 'Cancelled'}</h2>
        
        <div class="reservation-details">
          <p><strong>Reservation Code:</strong> ${code}</p>
          <p><strong>Name:</strong> ${customerName}</p>
          <p><strong>Email:</strong> ${customerEmail}</p>
          <p><strong>Party Size:</strong> ${partySize} ${partySize === 1 ? 'person' : 'people'}</p>
          <p><strong>Date:</strong> ${formatDate(date)}</p>
          <p><strong>Time:</strong> ${formatTime(time)}</p>
          ${specialRequests ? `<p><strong>Special Requests:</strong> ${specialRequests}</p>` : ''}
        </div>

        ${type === 'pending' ? `
          <p>Your reservation is pending confirmation. We will contact you shortly to confirm your reservation.</p>
          <p>If you need to make any changes, please call us at +491792994488.</p>
        ` : type === 'confirmed' ? `
          <p>Your reservation has been confirmed! We look forward to welcoming you to Salsabil.</p>
          <p>If you need to cancel or make changes, please call us at +491792994488 at least 2 hours in advance.</p>
        ` : `
          <p>Your reservation has been cancelled. We hope to see you at Salsabil soon!</p>
          <p>To make a new reservation, please visit our website or call us at +491792994488.</p>
        `}

        <div class="footer">
          <p><strong>Salsabil</strong><br>
          Wörther Str. 16, 10405 Berlin<br>
          Phone: +491792994488<br>
          Email: salsabil.2-salim@web.de</p>
        </div>
      </div>
    </body>
    </html>
  `

  return baseHTML
}

export function generateAdminNotificationHTML(reservation: Reservation) {
  const { customerName, customerEmail, customerPhone, partySize, date, time, code, specialRequests } = reservation
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Reservation - Salsabil Admin</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #D97706; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        .reservation-details { background: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
        .urgent { background: #FEF3C7; border-left: 4px solid #D97706; padding: 10px; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>New Reservation - Salsabil Admin</h1>
      </div>
      <div class="content">
        <div class="urgent">
          <strong>New reservation requires attention</strong>
        </div>
        
        <div class="reservation-details">
          <p><strong>Reservation Code:</strong> ${code}</p>
          <p><strong>Name:</strong> ${customerName}</p>
          <p><strong>Email:</strong> ${customerEmail}</p>
          ${customerPhone ? `<p><strong>Phone:</strong> ${customerPhone}</p>` : ''}
          <p><strong>Party Size:</strong> ${partySize} ${partySize === 1 ? 'person' : 'people'}</p>
          <p><strong>Date:</strong> ${new Intl.DateTimeFormat('de-DE', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(date))}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Status:</strong> Pending</p>
          ${specialRequests ? `<p><strong>Special Requests:</strong> ${specialRequests}</p>` : ''}
          <p><strong>Created:</strong> ${new Date().toLocaleString('de-DE')}</p>
        </div>

        <p>Please log into the admin panel to confirm this reservation.</p>
      </div>
    </body>
    </html>
  `
}

