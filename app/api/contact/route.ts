// app/api/contact/route.ts
import { NextResponse } from 'next/server'
import { ContactFormData } from '@/types'
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    // Check if Gmail credentials are configured
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error('Gmail credentials not configured')
      return NextResponse.json(
        { message: 'Email service not configured. Please try again later.' },
        { status: 500 }
      )
    }

    // Create Gmail transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    // Verify transporter configuration
    try {
      await transporter.verify()
      console.log('Gmail transporter is ready')
    } catch (verifyError) {
      console.error('Gmail transporter verification failed:', verifyError)
      return NextResponse.json(
        { message: 'Email service configuration error. Please try again later.' },
        { status: 500 }
      )
    }

    // Email options
    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      replyTo: email, // So you can reply directly to the sender
      to: process.env.GMAIL_USER, // Send to yourself
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1f2937; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6;">
            <p style="margin: 8px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 8px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 8px 0;"><strong>Subject:</strong> ${subject}</p>
            <div style="margin: 16px 0;">
              <strong>Message:</strong>
              <div style="background: white; padding: 12px; border-radius: 4px; margin-top: 8px; border: 1px solid #e5e7eb;">
                ${message.replace(/\n/g, '<br>')}
              </div>
            </div>
          </div>
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px; text-align: center;">
            Sent from your portfolio website • ${new Date().toLocaleString()}
          </p>
        </div>
      `,
      text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
Sent from your portfolio website
      `.trim()
    }

    // Send email
    const emailResult = await transporter.sendMail(mailOptions)
    console.log('Email sent successfully:', {
      messageId: emailResult.messageId,
      name,
      email,
      subject,
      timestamp: new Date().toISOString()
    })

    return NextResponse.json(
      { 
        message: 'Message sent successfully! I\'ll get back to you soon.' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    
    // Provide more specific error messages
    let errorMessage = 'Internal server error. Please try again later.'
    
    if (error instanceof Error) {
      if (error.message.includes('Invalid login')) {
        errorMessage = 'Email service configuration error. Please contact the site administrator.'
      } else if (error.message.includes('ECONNREFUSED')) {
        errorMessage = 'Unable to connect to email service. Please try again later.'
      }
    }

    return NextResponse.json(
      { message: errorMessage },
      { status: 500 }
    )
  }
}