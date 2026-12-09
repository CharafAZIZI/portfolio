import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { portfolioConfig } from '../config/portfolio.config';
import { Project } from '../models/portfolio.models';
import { TranslationService } from './translation.service';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(TranslationService);

  setHome(): void {
    const title = 'Charaf Azizi — Software Engineer & Full Stack Developer';
    this.setPage(title, this.i18n.t('meta.homeDescription'), '/');
  }

  setProject(project: Project): void {
    this.setPage(
      `${project.name} — Charaf Azizi`,
      this.i18n.localized(project.summary),
      `/projects/${project.slug}`,
    );
  }

  private setPage(title: string, description: string, path: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });

    if (portfolioConfig.portfolioUrl) {
      const url = new URL(path, portfolioConfig.portfolioUrl).toString();
      this.meta.updateTag({ property: 'og:url', content: url });
      this.updateCanonical(url);
    }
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
}
