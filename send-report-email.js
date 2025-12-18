import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

const reportPath = path.join(process.cwd(), 'playwright-report', 'index.html');

if (!fs.existsSync(reportPath)) {
  console.log('Report not found:', reportPath);
  process.exit(1);
}

const reportHTML = fs.readFileSync(reportPath, 'utf-8');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER, // Set in GitLab CI/CD variables
    pass: process.env.EMAIL_PASS, // Set in GitLab CI/CD variables
  },
});

const mailOptions = {
  from: `"QA Automation" <${process.env.EMAIL_USER}>`,
  to: process.env.EMAIL_TO || 'recipient@example.com',
  subject: `Playwright Test Results: ${process.env.TEST_TYPE || 'Unknown'}`,
  html: reportHTML,
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email:', error);
    process.exit(1);
  } else {
    console.log('Email sent:', info.response);
  }
});
