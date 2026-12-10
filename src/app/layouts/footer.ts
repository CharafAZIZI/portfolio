import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUp, LucideMail } from '@lucide/angular';
import { portfolioConfig } from '../core/config/portfolio.config';
import { githubProfileUrl, linkedInProfileUrl } from '../core/data/portfolio.data';
import { TranslationService } from '../core/services/translation.service';
import { GithubIconComponent } from '../shared/components/icons/github-icon';
import { LinkedinIconComponent } from '../shared/components/icons/linkedin-icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, GithubIconComponent, LinkedinIconComponent, LucideArrowUp, LucideMail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="hairline-t relative bg-surface">
      <div class="site-container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_auto] md:items-start">
        <div>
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

        <nav class="flex flex-col gap-3 text-sm" [attr.aria-label]="i18n.t('footer.navLabel')">
          @for (item of navItems; track item.fragment) {
            <a [routerLink]="['/']" [fragment]="item.fragment" class="footer-link">{{ i18n.t(item.label) }}</a>
          }
        </nav>

        <div class="flex flex-col gap-4">
          <div class="flex items-center gap-2">
            <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="icon-button brand-github" [attr.aria-label]="i18n.t('footer.github')">
              <app-github-icon [size]="18" />
            </a>
            <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="icon-button brand-linkedin" [attr.aria-label]="i18n.t('footer.linkedin')">
              <app-linkedin-icon [size]="18" />
            </a>
            <a [href]="'mailto:' + contactEmail" class="icon-button" [attr.aria-label]="i18n.t('footer.email')">
              <svg lucideMail class="size-4" aria-hidden="true"></svg>
            </a>
            <button type="button" class="icon-button" (click)="backToTop()" [attr.aria-label]="i18n.t('footer.backToTop')">
              <svg lucideArrowUp class="size-4" aria-hidden="true"></svg>
            </button>
          </div>
          <a [href]="'mailto:' + contactEmail" class="footer-link break-all">{{ contactEmail }}</a>
        </div>
      </div>

      <div class="border-t border-border">
        <div class="site-container py-5 text-center text-xs text-muted">© 2026 Charaf Azizi. {{ i18n.t('footer.rights') }}</div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly contactEmail = portfolioConfig.contactEmail;
  readonly navItems = [
    { fragment: 'about', label: 'nav.about' },
    { fragment: 'experience', label: 'nav.experience' },
    { fragment: 'projects', label: 'nav.projects' },
    { fragment: 'skills', label: 'nav.skills' },
    { fragment: 'education', label: 'nav.education' },
    { fragment: 'contact', label: 'nav.contact' },
  ] as const;

  backToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}