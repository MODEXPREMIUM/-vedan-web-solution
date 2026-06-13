import { Resend } from 'resend'

const resendApiKey = import.meta.env.VITE_RESEND_API_KEY

let resend: Resend | null = null

if (resendApiKey && resendApiKey !== 'your-resend-api-key') {
  resend = new Resend(resendApiKey)
}

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  service?: string
  message: string
}

export async function sendContactNotification(data: ContactFormData): Promise<{ error?: string }> {
  if (!resend) {
    console.log('Resend not configured. Contact form data:', data)
    return {}
  }

  try {
    const { error } = await resend.emails.send({
      from: 'Vedan Web Solution <noreply@vedanwebsolution.com>',
      to: 'anshjaiswal5328@gmail.com',
      subject: `New Contact Lead: ${data.name} - ${data.service || 'General Inquiry'}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Name</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${data.name}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Email</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${data.email}</td></tr>
            ${data.phone ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${data.phone}</td></tr>` : ''}
            ${data.company ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Company</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${data.company}</td></tr>` : ''}
            ${data.service ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Service</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${data.service}</td></tr>` : ''}
            <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Message</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${data.message}</td></tr>
          </table>
        </div>
      `,
    })

    if (error) return { error: error.message }
    return {}
  } catch (err) {
    console.error('Failed to send email:', err)
    return { error: 'Failed to send notification email' }
  }
}
