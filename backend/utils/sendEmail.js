// utils/sendEmail.js
// Sends real emails using Ethereal - a free FAKE inbox made for testing.
// You don't need a Gmail account or any setup - it creates a temporary
// test inbox automatically and gives you a link to "view" the email.
// (For a real live site later, you'd swap this for Gmail/SendGrid/etc.)

import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, html }) => {
  // Creates a brand new temporary test email account every time
  const testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  const info = await transporter.sendMail({
    from: '"Wearza" <no-reply@wearza.com>',
    to,
    subject,
    html,
  });

  // This link lets you literally OPEN and read the fake email in your browser
  const previewUrl = nodemailer.getTestMessageUrl(info);
  console.log("📧 Password reset email sent! Preview it here:", previewUrl);

  return previewUrl;
};

export default sendEmail;
