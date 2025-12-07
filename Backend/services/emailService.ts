// src/services/emailService.ts
import nodemailer from 'nodemailer';
import { config } from '../src/config/env';
interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.port === 465,
  auth: {
    user: config.smtp.user,
    pass: config.smtp.pass,
  },
});

export const sendEmail = async (options: EmailOptions): Promise<void> => {
  const mailOptions = {
    from: `Company Portal <${config.smtp.from}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text,
  };

  await transporter.sendMail(mailOptions);
};

export const sendContactConfirmation = async (
  email: string,
  name: string
): Promise<void> => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Thank you for contacting us, ${name}!</h2>
      <p>We have received your message and will get back to you within 24-48 hours.</p>
      <p>Best regards,<br>The Team</p>
    </div>
  `;

  await sendEmail({
    to: email,
    subject: 'We received your message',
    html,
  });
};

export const sendApplicationConfirmation = async (
  email: string,
  name: string,
  jobTitle: string
): Promise<void> => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Application Received</h2>
      <p>Dear ${name},</p>
      <p>Thank you for applying for the position of <strong>${jobTitle}</strong>.</p>
      <p>We have received your application and will review it carefully. If your qualifications match our requirements, we will contact you for the next steps.</p>
      <p>Best regards,<br>HR Team</p>
    </div>
  `;

  await sendEmail({
    to: email,
    subject: `Application Received - ${jobTitle}`,
    html,
  });
};

export const sendNewApplicationNotification = async (
  applicantName: string,
  jobTitle: string
): Promise<void> => {
  if (!config.admin.email) {
    console.warn('Admin email not configured');
    return;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>New Job Application</h2>
      <p>A new application has been received:</p>
      <ul>
        <li><strong>Applicant:</strong> ${applicantName}</li>
        <li><strong>Position:</strong> ${jobTitle}</li>
      </ul>
      <p>Login to the admin panel to review the application.</p>
    </div>
  `;

  await sendEmail({
    to: config.admin.email,
    subject: `New Application - ${jobTitle}`,
    html,
  });
};