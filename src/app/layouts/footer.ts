import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDownload, LucideMail } from '@lucide/angular';
import { portfolioConfig } from '../core/config/portfolio.config';
import { cvDocumentUrl, githubProfileUrl, linkedInProfileUrl } from '../core/data/portfolio.data';
import { TranslationService } from '../core/services/translation.service';
import { GithubIconComponent } from '../shared/components/icons/github-icon';
import { LinkedinIconComponent } from '../shared/components/icons/linkedin-icon';
import { MagneticDirective } from '../shared/directives/magnetic';
import { RevealDirective } from '../shared/directives/reveal';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, RevealDirective, MagneticDirective, GithubIconComponent, LinkedinIconComponent, LucideDownload, LucideMail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="hairline-t relative overflow-hidden bg-surface">
      <div class="footer-glow" aria-hidden="true"></div>

      <div class="site-container py-14 md:py-20">
        <div appReveal class="footer-cta">
          <p class="footer-eyebrow">{{ i18n.t('footer.ctaEyebrow') }}</p>
          <h2 class="footer-title">{{ i18n.t('footer.ctaTitle') }}</h2>
          <p class="footer-lead">{{ i18n.t('footer.ctaLead') }}</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a [href]="'mailto:' + contactEmail" class="button-primary" appMagnetic>
              <svg lucideMail class="size-4" aria-hidden="true"></svg>{{ i18n.t('hero.contact') }}
            </a>
            <a [href]="cvDocumentUrl" download="CV_Azizi_Charaf.pdf" class="button-secondary" appMagnetic>
              <svg lucideDownload class="size-4" aria-hidden="true"></svg>{{ i18n.t('nav.downloadCv') }}
            </a>
          </div>
        </div>
      </div>

      <div class="site-container grid gap-10 border-t border-border/70 py-12 md:grid-cols-[1.5fr_1fr_auto] md:items-start">
        <div appReveal>
          <a routerLink="/" class="inline-flex items-center gap-3">
            <span class="brand-logo">
              <span class="brand-logo-inner">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M13 11.5A5.5 5.5 0 1 0 13 20.5" />
                  <path d="M17.4 22 20.6 10 23.8 22" />
                  <path d="M18.7 17.8h3.8" />
                </svg>
              </span>
            </span>
            <span class="font-heading text-lg font-semibold tracking-tight text-foreground">Charaf Azizi</span>
          </a>
          <p class="mt-4 max-w-md text-sm leading-6 text-muted">{{ i18n.t('hero.title') }}</p>
          <p class="mt-2 text-sm text-muted">{{ i18n.t('common.location') }}</p>
        </div>

        <nav appReveal [appRevealDelay]="80" class="flex flex-col gap-3 text-sm" [attr.aria-label]="i18n.t('footer.navLabel')">
          @for (item of navItems; track item.fragment) {
            <a [routerLink]="['/']" [fragment]="item.fragment" class="footer-link">{{ i18n.t(item.label) }}</a>
          }
        </nav>

        <div appReveal [appRevealDelay]="140" class="flex flex-col gap-4">
          <div class="flex items-center gap-2">
            <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="icon-button brand-github" [attr.aria-label]="i18n.t('footer.github')" appMagnetic [appMagneticStrength]="0.2">
              <app-github-icon [size]="18" />
            </a>
            <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="icon-button brand-linkedin" [attr.aria-label]="i18n.t('footer.linkedin')" appMagnetic [appMagneticStrength]="0.2">
              <app-linkedin-icon [size]="18" />
            </a>
            <a [href]="'mailto:' + contactEmail" class="icon-button" [attr.aria-label]="i18n.t('footer.email')" appMagnetic [appMagneticStrength]="0.2">
              <svg lucideMail class="size-4" aria-hidden="true"></svg>
            </a>
          </div>
          <a [href]="'mailto:' + contactEmail" class="footer-link break-all">{{ contactEmail }}</a>
        </div>
      </div>

      <p class="footer-wordmark" aria-hidden="true">Charaf Azizi</p>

      <div class="border-t border-border">
        <div class="site-container flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-muted sm:flex-row sm:text-left">
          <span>© 2026 Charaf Azizi. {{ i18n.t('footer.rights') }}</span>
          <span class="font-mono tracking-wide">Angular · TypeScript · SCSS</span>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly contactEmail = portfolioConfig.contactEmail;
  readonly cvDocumentUrl = cvDocumentUrl;
  readonly navItems = [
    { fragment: 'about', label: 'nav.about' },
    { fragment: 'experience', label: 'nav.experience' },
    { fragment: 'projects', label: 'nav.projects' },
    { fragment: 'skills', label: 'nav.skills' },
    { fragment: 'education', label: 'nav.education' },
    { fragment: 'contact', label: 'nav.contact' },
  ] as const;
}
