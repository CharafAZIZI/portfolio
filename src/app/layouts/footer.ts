import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUp, LucideExternalLink } from '@lucide/angular';
import { portfolioConfig } from '../core/config/portfolio.config';
import { githubProfileUrl, linkedInProfileUrl } from '../core/data/portfolio.data';
import { TranslationService } from '../core/services/translation.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, LucideArrowUp, LucideExternalLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-border bg-surface">
      <div class="site-container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_auto] md:items-start">
        <div>
          <a routerLink="/" class="font-heading text-xl font-semibold text-foreground">Charaf Azizi</a>
          <p class="mt-3 max-w-md text-sm leading-6 text-muted">{{ i18n.t('hero.title') }}</p>
          <p class="mt-3 text-sm text-muted">{{ i18n.t('common.location') }}</p>
        </div>
        <div class="flex flex-col gap-3 text-sm">
          <a [routerLink]="['/']" fragment="projects" class="footer-link">{{ i18n.t('nav.projects') }}</a>
          <a [routerLink]="['/']" fragment="experience" class="footer-link">{{ i18n.t('nav.experience') }}</a>
          <a [routerLink]="['/']" fragment="contact" class="footer-link">{{ i18n.t('nav.contact') }}</a>
          <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="footer-link inline-flex items-center gap-2">
            <svg lucideExternalLink class="size-4" aria-hidden="true"></svg> GitHub
          </a>
          <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="footer-link inline-flex items-center gap-2">
            <svg lucideExternalLink class="size-4" aria-hidden="true"></svg> LinkedIn
          </a>
          <a [href]="'mailto:' + contactEmail" class="footer-link break-all">{{ contactEmail }}</a>
        </div>
        <button type="button" class="icon-button" (click)="backToTop()" [attr.aria-label]="i18n.t('footer.backToTop')">
          <svg lucideArrowUp class="size-5" aria-hidden="true"></svg>
        </button>
      </div>
      <div class="border-t border-border">
        <div class="site-container py-5 text-xs text-muted">© 2026 Charaf Azizi. {{ i18n.t('footer.rights') }}</div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly contactEmail = portfolioConfig.contactEmail;

  backToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
