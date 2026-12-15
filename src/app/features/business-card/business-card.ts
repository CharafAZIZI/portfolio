import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { LucideDownload, LucideExternalLink, LucideMapPin } from '@lucide/angular';
import { portfolioConfig } from '../../core/config/portfolio.config';
import { githubProfileUrl, linkedInProfileUrl } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';
import { SpotlightDirective } from '../../shared/directives/spotlight';
import { TiltDirective } from '../../shared/directives/tilt';
import { GithubIconComponent } from '../../shared/components/icons/github-icon';
import { LinkedinIconComponent } from '../../shared/components/icons/linkedin-icon';

@Component({
  selector: 'app-business-card',
  imports: [SectionHeadingComponent, RevealDirective, SpotlightDirective, TiltDirective, GithubIconComponent, LinkedinIconComponent, LucideDownload, LucideMapPin],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hairline-y section-shell relative bg-surface/40">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('card.subtitle')" [title]="i18n.t('card.title')" />
        <div
          appReveal
          appSpotlight
          appTilt
          class="spotlight-card tilt-surface sheen-card mx-auto grid max-w-4xl overflow-hidden rounded-[var(--radius-panel)] border border-border bg-background shadow-2xl shadow-black/10"
          [class.md:grid-cols-[1fr_13rem]]="hasPublicUrl"
        >
          <!-- Ambient halo behind the card (opacity-only breathing) -->
          <div class="business-card-halo" aria-hidden="true"></div>
          <div class="p-7 md:p-10">
            <div class="flex items-center gap-5">
              <picture class="business-card-photo size-16 shrink-0 overflow-hidden rounded-full border border-primary/50 bg-surface">
                <source type="image/avif" srcset="images/charaf-azizi-portrait-400.avif" sizes="64px" />
                <source type="image/webp" srcset="images/charaf-azizi-portrait-400.webp" sizes="64px" />
                <img
                  src="images/charaf-azizi-portrait-800.jpg"
                  [alt]="i18n.t('hero.portraitAlt')"
                  width="64"
                  height="64"
                  sizes="64px"
                  loading="lazy"
                  decoding="async"
                  class="size-full object-cover"
                />
              </picture>
              <div>
                <h3 class="font-heading text-2xl font-semibold text-foreground">Charaf Azizi</h3>
                <p class="mt-1 text-sm text-primary">Software Engineer · Full Stack · AI</p>
              </div>
            </div>
            <p class="mt-7 inline-flex items-center gap-2 text-sm text-muted"><svg lucideMapPin class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('common.location') }}</p>
            <p class="mt-2 text-sm break-all text-muted">{{ contactEmail }}</p>
            <div class="mt-7 flex flex-wrap gap-3">
              <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="button-secondary brand-github"><app-github-icon [size]="16" />GitHub</a>
              <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="button-secondary brand-linkedin"><app-linkedin-icon [size]="16" />LinkedIn</a>
              <button type="button" class="button-primary" (click)="downloadVcard()"><svg lucideDownload class="size-4" aria-hidden="true"></svg>{{ i18n.t('card.downloadVcard') }}</button>
            </div>
          </div>
          @if (publicUrl) {
            <div class="grid place-items-center border-t border-border bg-surface p-7 md:border-t-0 md:border-l">
              <div class="text-center">
                @if (qrCodeDataUrl()) {
                  <img [src]="qrCodeDataUrl()" [alt]="i18n.t('card.qrAlt')" class="card-qr-pop size-40 rounded-[var(--radius-control)] border border-border" width="160" height="160" />
                  <p class="mt-4 max-w-40 text-xs break-all text-muted">{{ publicUrl }}</p>
                } @else {
                  <!-- Space reserved until the browser generates the QR code (no layout shift). -->
                  <div class="size-40" aria-hidden="true"></div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class BusinessCardComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly contactEmail = portfolioConfig.contactEmail;
  readonly publicUrl = portfolioConfig.portfolioUrl;
  readonly hasPublicUrl = portfolioConfig.portfolioUrl !== '';
  readonly qrCodeDataUrl = signal('');
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (this.publicUrl && isPlatformBrowser(this.platformId)) {
      void this.generateQrCode();
    }
  }

  downloadVcard(): void {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Charaf Azizi',
      'N:Azizi;Charaf;;;',
      'TITLE:Software Engineer | Full Stack Developer | AI Enthusiast',
      'ADR;TYPE=WORK:;;;Oujda;;;Morocco',
      `URL:${this.githubUrl}`,
      `URL:${this.linkedInUrl}`,
    ];

    if (portfolioConfig.portfolioUrl) lines.push(`URL:${portfolioConfig.portfolioUrl}`);
    if (portfolioConfig.contactEmail) lines.push(`EMAIL:${portfolioConfig.contactEmail}`);
    lines.push('END:VCARD');

    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'charaf-azizi.vcf';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  private async generateQrCode(): Promise<void> {
    // `qrcode` is CommonJS: production bundles expose it under `default`,
    // while the dev server also spreads its named exports. Handle both.
    type QrCodeApi = typeof import('qrcode');
    const imported = (await import('qrcode')) as QrCodeApi & { default?: QrCodeApi };
    const QRCode = imported.default ?? imported;
    const dataUrl = await QRCode.toDataURL(this.publicUrl, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 192,
    });
    this.qrCodeDataUrl.set(dataUrl);
  }
}
