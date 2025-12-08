"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendNewApplicationNotification = exports.sendApplicationConfirmation = exports.sendContactConfirmation = exports.sendEmail = void 0;
// src/services/emailService.ts
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_1 = require("../src/config/env");
const transporter = nodemailer_1.default.createTransport({
    host: env_1.config.smtp.host,
    port: env_1.config.smtp.port,
    secure: env_1.config.smtp.port === 465,
    auth: {
        user: env_1.config.smtp.user,
        pass: env_1.config.smtp.pass,
    },
});
const sendEmail = async (options) => {
    const mailOptions = {
        from: `Company Portal <${env_1.config.smtp.from}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
    };
    await transporter.sendMail(mailOptions);
};
exports.sendEmail = sendEmail;
const sendContactConfirmation = async (email, name) => {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Thank you for contacting us, ${name}!</h2>
      <p>We have received your message and will get back to you within 24-48 hours.</p>
      <p>Best regards,<br>The Team</p>
    </div>
  `;
    await (0, exports.sendEmail)({
        to: email,
        subject: 'We received your message',
        html,
    });
};
exports.sendContactConfirmation = sendContactConfirmation;
const sendApplicationConfirmation = async (email, name, jobTitle) => {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Application Received</h2>
      <p>Dear ${name},</p>
      <p>Thank you for applying for the position of <strong>${jobTitle}</strong>.</p>
      <p>We have received your application and will review it carefully. If your qualifications match our requirements, we will contact you for the next steps.</p>
      <p>Best regards,<br>HR Team</p>
    </div>
  `;
    await (0, exports.sendEmail)({
        to: email,
        subject: `Application Received - ${jobTitle}`,
        html,
    });
};
exports.sendApplicationConfirmation = sendApplicationConfirmation;
const sendNewApplicationNotification = async (applicantName, jobTitle) => {
    if (!env_1.config.admin.email) {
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
    await (0, exports.sendEmail)({
        to: env_1.config.admin.email,
        subject: `New Application - ${jobTitle}`,
        html,
    });
};
exports.sendNewApplicationNotification = sendNewApplicationNotification;
//# sourceMappingURL=emailService.js.map