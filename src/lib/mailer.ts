import nodemailer from "nodemailer";

export interface EmailAttachment {
  filename: string;
  content: Buffer | string;
  contentType?: string;
}

export interface SendEmailOptions {
  subject: string;
  html: string;
  replyTo?: string;
  to?: string;
  pdfBuffer: Buffer;
  pdfFilename: string;
  additionalAttachments?: EmailAttachment[];
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export async function sendSubmissionEmail(options: SendEmailOptions): Promise<SendEmailResult> {
  const smtpUser = process.env.SMTP_USER || "6ziaurrehman@gmail.com";
  const smtpPass = (process.env.SMTP_PASS || "vmlr geay vvhl cqhj").replace(/\s+/g, "");
  const recipient = options.to || process.env.NOTIFICATION_RECIPIENT || "6ziaurrehman@gmail.com";

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const attachments: EmailAttachment[] = [
    {
      filename: options.pdfFilename,
      content: options.pdfBuffer,
      contentType: "application/pdf",
    },
  ];

  if (options.additionalAttachments && options.additionalAttachments.length > 0) {
    attachments.push(...options.additionalAttachments);
  }

  try {
    const info = await transporter.sendMail({
      from: `"Suncore Immigration" <${smtpUser}>`,
      to: recipient,
      replyTo: options.replyTo || smtpUser,
      subject: options.subject,
      html: options.html,
      attachments: attachments.map((att) => ({
        filename: att.filename,
        content: att.content,
        contentType: att.contentType,
      })),
    });

    console.log(`[Mailer] Email sent successfully to ${recipient}. MessageId: ${info.messageId}`);
    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error(`[Mailer] Error sending email:`, errorMsg);
    return {
      success: false,
      error: errorMsg,
    };
  }
}
