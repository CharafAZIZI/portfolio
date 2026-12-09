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
      <div class="hero-glow absolute" aria-hidden="true"></div>
      <div class="site-container relative grid min-h-[calc(100svh-4.5rem)] items-center gap-14 py-16 lg:grid-cols-[1.35fr_0.65fr] lg:py-24">
        <div class="max-w-4xl">
          <div class="hero-enter mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-xs font-medium text-muted" style="--stagger: 0">
            <span class="size-2 rounded-full bg-accent" aria-hidden="true"></span>
            {{ i18n.t('hero.eyebrow') }}
          </div>
          <h1 class="hero-enter font-heading text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl" style="--stagger: 1">
            Charaf<br /><span class="hero-name">Azizi.</span>
          </h1>
          <p class="hero-enter mt-7 max-w-2xl font-heading text-lg font-medium leading-8 text-foreground md:text-xl" style="--stagger: 2">
            {{ i18n.t('hero.title') }}
          </p>
          <p class="hero-enter mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg" style="--stagger: 3">
            {{ i18n.t('hero.description') }}
          </p>

          <div class="hero-enter mt-7 flex flex-wrap gap-3 text-sm text-muted" style="--stagger: 4">
            <span class="inline-flex items-center gap-2"><svg lucideMapPin class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('common.location') }}</span>
            <span class="inline-flex items-center gap-2"><svg lucideCalendarDays class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('hero.availability') }}</span>
          </div>

          <div class="hero-enter mt-9 flex flex-wrap items-center gap-3" style="--stagger: 5">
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

        <div class="hero-enter hero-portrait relative mx-auto w-full max-w-sm lg:mx-0" style="--stagger: 3">
          <div class="aspect-[4/5] rounded-[var(--radius-panel)] border border-border bg-surface p-3 shadow-2xl shadow-black/10">
            <div class="relative h-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-light">
              <img
                [ngSrc]="portraitImageUrl"
                [alt]="i18n.t('hero.portraitAlt')"
                width="480"
                height="480"
                class="h-full w-full object-contain"
                priority
              />
              <span class="absolute right-4 bottom-4 rounded-full bg-background/85 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-accent">OUJDA / MA</span>
            </div>
          </div>
          <div class="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-[var(--radius-panel)] border border-primary/30" aria-hidden="true"></div>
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
