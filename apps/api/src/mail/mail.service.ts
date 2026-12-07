import { Injectable, Logger } from '@nestjs/common';
import { EmailClient } from '@azure/communication-email';

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html: string;
}

/** Envía un correo; se puede reemplazar en las pruebas. */
export type MailSender = (mail: Mail) => Promise<void>;

/**
 * Correo con Azure Communication Services (ACS_CONNECTION_STRING y MAIL_FROM). Sin
 * configurar, en desarrollo escribe el correo en la consola (para probar el enlace) y en
 * producción solo avisa en los logs.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger('Mail');
  private readonly from = process.env['MAIL_FROM'];
  private readonly client: EmailClient | null;
  /** Reemplazable en pruebas. */
  sender: MailSender;

  constructor() {
    const connection = process.env['ACS_CONNECTION_STRING'];
    this.client = connection && this.from ? new EmailClient(connection) : null;
    this.sender = (mail) => this.deliver(mail);
  }

  get configured(): boolean {
    return this.client !== null;
  }

  /** No espera a que el correo llegue: solo a que Azure lo acepte. Los errores van a los logs. */
  async send(mail: Mail): Promise<void> {
    try {
      await this.sender(mail);
    } catch (err) {
      this.logger.error(`No se pudo enviar «${mail.subject}»: ${(err as Error).message}`);
    }
  }

  private async deliver(mail: Mail): Promise<void> {
    if (!this.client || !this.from) {
      if (process.env['NODE_ENV'] === 'production') {
        this.logger.warn(`Correo sin configurar: no se envió «${mail.subject}»`);
      } else {
        this.logger.log(`(desarrollo, sin enviar) Para ${mail.to}: ${mail.subject}\n${mail.text}`);
      }
      return;
    }
    await this.client.beginSend({
      senderAddress: this.from,
      recipients: { to: [{ address: mail.to }] },
      content: { subject: mail.subject, plainText: mail.text, html: mail.html },
    });
  }
}
