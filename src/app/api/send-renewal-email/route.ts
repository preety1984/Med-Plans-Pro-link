
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { recipientEmail, subject, emailContent } = await request.json();

    if (!recipientEmail || !subject || !emailContent) {
      return NextResponse.json({ success: false, error: 'Missing required email parameters.' }, { status: 400 });
    }

    // Configure Nodemailer transporter
    // IMPORTANT: Replace with your actual email service configuration and credentials.
    // It's highly recommended to use environment variables for sensitive data.
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com', // Example: 'smtp.gmail.com' for Gmail
      port: Number(process.env.SMTP_PORT) || 587, // 587 for TLS, 465 for SSL
      secure: (process.env.SMTP_SECURE === 'true') || false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER, // Your email address
        pass: process.env.SMTP_PASSWORD, // Your email password or app-specific password
      },
      // For development with self-signed certificates if using a local SMTP server:
      // tls: {
      //   rejectUnauthorized: false 
      // }
    });
    
    // Verify transporter configuration (optional, good for debugging)
    // await transporter.verify(); 

    const mailOptions = {
      from: `"MediCare Finder" <${process.env.SMTP_SENDER_EMAIL || process.env.SMTP_USER}>`, // Sender address
      to: recipientEmail, // List of receivers
      subject: subject, // Subject line
      text: emailContent, // Plain text body
      // html: `<p>${emailContent.replace(/\n/g, '<br>')}</p>`, // HTML body (optional)
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Email sent successfully.' });

  } catch (error) {
    console.error('Error sending email:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: `Failed to send email: ${errorMessage}` }, { status: 500 });
  }
}
