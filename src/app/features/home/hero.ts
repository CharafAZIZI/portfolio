import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCalendarDays, LucideDownload, LucideExternalLink, LucideMapPin } from '@lucide/angular';
import { cvDocumentUrl, githubProfileUrl, linkedInProfileUrl, portraitImageUrl } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, NgOptimizedImage, LucideArrowRight, LucideCalendarDays, LucideDownload, LucideExternalLink, LucideMapPin],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative overflow-hidden border-b border-border">
      <div class="hero-grid absolute inset-0" aria-hidden="true"></div>
      <div class="site-container relative grid min-h-[calc(100svh-4.5rem)] items-center gap-14 py-16 lg:grid-cols-[1.35fr_0.65fr] lg:py-24">
        <div class="max-w-4xl">
          <div class="mb-7 inline-flex items-center gap-2 border border-border bg-surface px-3 py-2 text-xs font-medium text-muted">
            <span class="size-2 bg-accent" aria-hidden="true"></span>
            {{ i18n.t('hero.eyebrow') }}
          </div>
          <h1 class="font-heading text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
            Charaf<br /><span class="text-primary">Azizi.</span>
          </h1>
          <p class="mt-7 max-w-2xl font-heading text-lg font-medium leading-8 text-foreground md:text-xl">
            {{ i18n.t('hero.title') }}
          </p>
          <p class="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
            {{ i18n.t('hero.description') }}
          </p>

          <div class="mt-7 flex flex-wrap gap-3 text-sm text-muted">
            <span class="inline-flex items-center gap-2"><svg lucideMapPin class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('common.location') }}</span>
            <span class="inline-flex items-center gap-2"><svg lucideCalendarDays class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('hero.availability') }}</span>
          </div>

          <div class="mt-9 flex flex-wrap items-center gap-3">
            <a [routerLink]="['/']" fragment="projects" class="button-primary">
              {{ i18n.t('hero.explore') }}
              <svg lucideArrowRight class="size-4" aria-hidden="true"></svg>
            </a>
            <a [routerLink]="['/']" fragment="contact" class="button-secondary">{{ i18n.t('hero.contact') }}</a>
            <a [href]="cvDocumentUrl" download="CV_Azizi_Charaf.pdf" class="button-secondary">
              <svg lucideDownload class="size-4" aria-hidden="true"></svg>{{ i18n.t('nav.downloadCv') }}
            </a>
            <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="icon-button ml-1" aria-label="GitHub — Charaf Azizi">
              <svg lucideExternalLink class="size-5" aria-hidden="true"></svg>
            </a>
            <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="icon-button" aria-label="LinkedIn — Charaf Azizi">
              <svg lucideExternalLink class="size-5" aria-hidden="true"></svg>
            </a>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-sm lg:mx-0">
          <div class="aspect-[4/5] border border-border bg-surface p-3 shadow-2xl shadow-black/10">
            <div class="relative h-full overflow-hidden border border-border bg-surface-light">
              <img
                [ngSrc]="portraitImageUrl"
                [alt]="i18n.t('hero.portraitAlt')"
                width="480"
                height="480"
                class="h-full w-full object-contain"
                priority
              />
              <span class="absolute right-4 bottom-4 bg-background/85 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-accent">OUJDA / MA</span>
            </div>
          </div>
          <div class="absolute -right-3 -bottom-3 -z-10 h-full w-full border border-primary/30" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly portraitImageUrl = portraitImageUrl;
  readonly cvDocumentUrl = cvDocumentUrl;
}
