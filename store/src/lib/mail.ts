import nodemailer from "nodemailer";
import { SITE_NAME } from "@/lib/site";

// Outgoing email, sent through the store's Gmail account (GMAIL_USER + an App Password).
// Returns false when email is not configured, so callers can carry on without it.

const transporter = process.env.GMAIL_APP_PASSWORD
  ? nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    })
  : null;

export const STORE_EMAIL = process.env.GMAIL_USER ?? "";

export interface Mail {
  to: string;
  subject: string;
  html: string;
  text?: string;
  bcc?: string;
  replyTo?: string;
}

export const isMailConfigured = () => transporter !== null;

export async function sendMail(mail: Mail): Promise<boolean> {
  if (!transporter) return false;
  await transporter.sendMail({ from: `"${SITE_NAME}" <${STORE_EMAIL}>`, ...mail });
  return true;
}
