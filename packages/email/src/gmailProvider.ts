import nodemailer from "nodemailer";
import type { EmailProvider, SendEmailParams, SendResult } from "./types";

/**
 * Sends through a normal Gmail account (app password) — free, no domain
 * needed, up to about 500 messages a day. Meant for the first sales; switch
 * to a verified domain on Resend when volume grows.
 */
export class GmailProvider implements EmailProvider {
  readonly name = "gmail";
  private transport;

  constructor(
    private user: string,
    appPassword: string
  ) {
    this.transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass: appPassword.replace(/\s+/g, "") }, // Google shows it in groups of four
      connectionTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }

  async send(params: SendEmailParams): Promise<SendResult> {
    const info = await this.transport.sendMail({
      from: { name: "INNER", address: this.user },
      // Replies come back tagged, so a Gmail filter can file them under INNER.
      replyTo: this.user.replace("@", "+inner@"),
      to: params.to,
      subject: params.subject,
      html: params.html,
      attachments: params.attachments,
    });
    return { ok: info.accepted.length > 0, providerRef: info.messageId };
  }
}
