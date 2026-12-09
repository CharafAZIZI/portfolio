import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { Language, LocalizedText } from '../models/portfolio.models';
import { TranslationKey, translations } from '../i18n/translations';

const LANGUAGE_STORAGE_KEY = 'charaf-portfolio-language';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly language = signal<Language>(this.initialLanguage());

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;

      if (this.isBrowser) {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      }
    });
  }

  setLanguage(language: Language): void {
    this.language.set(language);
  }

  t(key: TranslationKey): string {
    return translations[this.language()][key] ?? translations.en[key];
  }

  localized(text: LocalizedText): string {
    return text[this.language()];
  }

  private initialLanguage(): Language {
    if (this.isBrowser) {
      const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (storedLanguage === 'en' || storedLanguage === 'fr') {
        return storedLanguage;
      }
    }

    const documentLanguage = this.document.documentElement.lang;
    return documentLanguage === 'fr' ? 'fr' : 'en';
  }
}
