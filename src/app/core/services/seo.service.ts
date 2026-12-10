import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { portfolioConfig } from '../config/portfolio.config';
import { Language, Project } from '../models/portfolio.models';
import { githubProfileUrl, linkedInProfileUrl } from '../data/portfolio.data';
import { TranslationService } from './translation.service';

/** Open Graph share image (our own asset; no invented imagery). */
const OG_IMAGE_PATH = 'images/charaf-azizi-portrait-800.jpg';

const OG_LOCALES: Record<Language, string> = {
  en: 'en_US',
  fr: 'fr_FR',
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(TranslationService);

  /** The home title lives in the route definition and index.html — no duplicate here. */
  setHome(): void {
    this.setPage(this.i18n.t('meta.homeDescription'), '/');
  }

  setProject(project: Project): void {
    this.setPage(this.i18n.localized(project.summary), `/projects/${project.slug}`, `${project.name} — Charaf Azizi`);
  }

  private setPage(description: string, path: string, title?: string): void {
    // The route title already set the document title; project pages pass theirs explicitly.
    if (title) this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: this.title.getTitle() });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALES[this.i18n.language()] });
    this.meta.updateTag({ name: 'twitter:title', content: this.title.getTitle() });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    if (portfolioConfig.portfolioUrl) {
      const url = new URL(path, portfolioConfig.portfolioUrl).toString();
      const imageUrl = new URL(OG_IMAGE_PATH, portfolioConfig.portfolioUrl).toString();
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:image', content: imageUrl });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
      this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
      this.updateCanonical(url);
    } else {
      this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    }

    this.updateJsonLd();
  }

  private updateCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }

  /** Person structured data — every field comes from verified existing content. */
  private updateJsonLd(): void {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Charaf Azizi',
      jobTitle: this.i18n.t('hero.title'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Oujda',
        addressCountry: 'MA',
      },
      sameAs: [githubProfileUrl, linkedInProfileUrl],
    };

    let script = this.document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }
}