import { Injectable, InjectionToken, inject } from '@angular/core';
import { portfolioConfig } from '../config/portfolio.config';
import { ContactMessage, ContactResult } from '../models/portfolio.models';
import { TranslationService } from './translation.service';

export interface ContactProvider {
  send(message: ContactMessage): Promise<ContactResult>;
}

/** Local-only provider: kept for unit tests, never used in the real app. */
@Injectable({ providedIn: 'root' })
export class LocalContactProvider implements ContactProvider {
  private readonly i18n = inject(TranslationService);

  async send(_message: ContactMessage): Promise<ContactResult> {
    return { status: 'opened-mail', message: this.i18n.t('contact.localNotice') };
  }
}

/**
 * Delivery through EmailJS (browser SDK, no backend). The library is loaded
 * with a dynamic import inside send() so it never reaches the server bundle.
 */
@Injectable({ providedIn: 'root' })
export class EmailJsContactProvider implements ContactProvider {
  private readonly i18n = inject(TranslationService);

  async send(message: ContactMessage): Promise<ContactResult> {
    const { serviceId, templateId, publicKey } = portfolioConfig.emailjs;

    try {
      const emailjs = await import('@emailjs/browser');
      await withTimeout(
        emailjs.send(
          serviceId,
          templateId,
          {
            name: message.name,
            email: message.email,
            subject: message.subject,
            message: message.message,
          },
          { publicKey },
        ),
        15_000,
      );

      return { status: 'sent', message: this.i18n.t('contact.sent') };
    } catch {
      return { status: 'error', message: this.i18n.t('contact.error') };
    }
  }
}

/**
 * Fallback when EmailJS is not configured: opens the visitor's mail client
 * addressed to the official contact email (from portfolio.config.ts).
 */
@Injectable({ providedIn: 'root' })
export class MailtoContactProvider implements ContactProvider {
  private readonly i18n = inject(TranslationService);

  async send(message: ContactMessage): Promise<ContactResult> {
    const email = portfolioConfig.contactEmail;
    const subject = encodeURIComponent(message.subject);
    const body = encodeURIComponent(
      `${message.message}\n\n— ${message.name} <${message.email}>`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

    return { status: 'opened-mail', message: this.i18n.t('contact.openedMail') };
  }
}

/**
 * Picks EmailJS delivery when the three public values are configured, and the
 * mail-client fallback otherwise. This is the provider the contact form uses.
 */
export const CONTACT_PROVIDER = new InjectionToken<ContactProvider>('CONTACT_PROVIDER', {
  providedIn: 'root',
  factory: () => {
    const { serviceId, templateId, publicKey } = portfolioConfig.emailjs;
    const configured = Boolean(serviceId.trim() && templateId.trim() && publicKey.trim());
    return configured ? inject(EmailJsContactProvider) : inject(MailtoContactProvider);
  },
});

/** Rejects after `ms` so a stalled network call never hangs the form. */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('contact-timeout')), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}