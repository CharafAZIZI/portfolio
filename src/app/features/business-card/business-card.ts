import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { LucideDownload, LucideExternalLink, LucideMapPin, LucideQrCode } from '@lucide/angular';
import { portfolioConfig } from '../../core/config/portfolio.config';
import { githubProfileUrl, linkedInProfileUrl, portraitImageUrl } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-business-card',
  imports: [SectionHeadingComponent, RevealDirective, NgOptimizedImage, LucideDownload, LucideExternalLink, LucideMapPin, LucideQrCode],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section-shell border-y border-border bg-surface/40">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('card.subtitle')" [title]="i18n.t('card.title')" />
        <div appReveal class="mx-auto grid max-w-4xl overflow-hidden rounded-[var(--radius-panel)] border border-border bg-background shadow-2xl shadow-black/10 md:grid-cols-[1fr_13rem]">
          <div class="p-7 md:p-10">
            <div class="flex items-center gap-5">
              <img [ngSrc]="portraitImageUrl" [alt]="i18n.t('hero.portraitAlt')" width="96" height="96" class="size-16 shrink-0 rounded-full border border-primary/50 bg-surface object-cover" />
              <div>
                <h3 class="font-heading text-2xl font-semibold text-foreground">Charaf Azizi</h3>
                <p class="mt-1 text-sm text-primary">Software Engineer · Full Stack · AI</p>
              </div>
            </div>
            <p class="mt-7 inline-flex items-center gap-2 text-sm text-muted"><svg lucideMapPin class="size-4 text-accent"></svg>{{ i18n.t('common.location') }}</p>
            <p class="mt-2 text-sm break-all text-muted">{{ contactEmail }}</p>
            <div class="mt-7 flex flex-wrap gap-3">
              <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="button-secondary"><svg lucideExternalLink class="size-4"></svg>GitHub</a>
              <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="button-secondary"><svg lucideExternalLink class="size-4"></svg>LinkedIn</a>
              <button type="button" class="button-primary" (click)="downloadVcard()"><svg lucideDownload class="size-4"></svg>{{ i18n.t('card.downloadVcard') }}</button>
            </div>
          </div>
          <div class="grid place-items-center border-t border-border bg-surface p-7 md:border-t-0 md:border-l">
            <div class="text-center">
              @if (qrCodeDataUrl()) {
                <img [src]="qrCodeDataUrl()" [alt]="i18n.t('card.qrAlt')" class="size-40 rounded-[var(--radius-control)] border border-border" width="160" height="160" />
                <p class="mt-4 max-w-40 text-xs break-all text-muted">{{ publicUrl }}</p>
              } @else {
                <svg lucideQrCode class="mx-auto size-20 text-muted/50" aria-hidden="true"></svg>
                <p class="mt-4 text-xs leading-5 text-muted">{{ i18n.t('card.qrPending') }}</p>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class BusinessCardComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly portraitImageUrl = portraitImageUrl;
  readonly contactEmail = portfolioConfig.contactEmail;
  readonly publicUrl = portfolioConfig.portfolioUrl;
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
    const QRCode = await import('qrcode');
    const dataUrl = await QRCode.toDataURL(this.publicUrl, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 192,
    });
    this.qrCodeDataUrl.set(dataUrl);
  }
}
