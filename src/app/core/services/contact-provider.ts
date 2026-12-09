import { Injectable } from '@angular/core';
import { ContactMessage, ContactResult } from '../models/portfolio.models';

export interface ContactProvider {
  send(message: ContactMessage): Promise<ContactResult>;
}

@Injectable({ providedIn: 'root' })
export class LocalContactProvider implements ContactProvider {
  async send(_message: ContactMessage): Promise<ContactResult> {
    return {
      delivered: false,
      message: {
        en: 'Your message is valid. No email was sent because a delivery provider is not configured yet.',
        fr: 'Votre message est valide. Aucun e-mail n’a été envoyé car aucun service de livraison n’est configuré.',
      },
    };
  }
}
