import { Injectable } from '@angular/core';
import { SITE } from '../data/site.config';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

/** 'sent' means EmailJS delivered it. 'mail-app' means the visitor's email app was opened. */
export type ContactResult = 'sent' | 'mail-app';

@Injectable({ providedIn: 'root' })
export class ContactService {
  async send(message: ContactMessage): Promise<ContactResult> {
    const { serviceId, templateId, publicKey } = SITE.emailJs;

    if (serviceId && templateId && publicKey) {
      const { send } = await import('@emailjs/browser');
      // These names must match the {{fields}} in your EmailJS template
      await send(
        serviceId,
        templateId,
        { from_name: message.name, reply_to: message.email, message: message.message },
        { publicKey },
      );
      return 'sent';
    }

    this.open(this.mailLink(message));
    return 'mail-app';
  }

  mailLink({ name, email, message }: ContactMessage): string {
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  protected open(url: string): void {
    window.location.href = url;
  }
}
