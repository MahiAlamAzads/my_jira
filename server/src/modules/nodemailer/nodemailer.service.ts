import nodemailer, { Transporter, SendMailOptions } from 'nodemailer';

// Create a reusable transporter with connection pooling
const transporter: Transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  pool: true, // Reuses connections instead of opening a new one per email
  maxConnections: 5,
  maxMessages: 100,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface EmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: SendMailOptions['attachments'];
}

export const sendEmail = async (payload: EmailPayload) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: payload.to,
      cc: payload.cc,
      bcc: payload.bcc,
      subject: payload.subject,
      // Auto-generates plain text fallback by stripping HTML tags if text isn't provided
      text: payload.text || payload.html.replace(/<[^>]*>?/gm, ''),
      html: payload.html,
      attachments: payload.attachments,
    });

    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

// Optional: Call this once when your server starts to verify SMTP credentials
export const verifyEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log('✅ SMTP server is ready to take messages');
  } catch (error) {
    console.error('❌ SMTP connection failed:', error);
  }
};
