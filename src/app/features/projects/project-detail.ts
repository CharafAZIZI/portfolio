import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideArrowUpRight, LucideChevronLeft, LucideChevronRight, LucideExternalLink, LucideMaximize, LucideX } from '@lucide/angular';
import { projects } from '../../core/data/portfolio.data';
import { SeoService } from '../../core/services/seo.service';
import { TranslationService } from '../../core/services/translation.service';
import { RevealDirective } from '../../shared/directives/reveal';
import { MagneticDirective } from '../../shared/directives/magnetic';
import { GithubIconComponent } from '../../shared/components/icons/github-icon';

@Component({
  selector: 'app-project-detail',
  imports: [
    RouterLink,
    RevealDirective,
    MagneticDirective,
    GithubIconComponent,
    LucideArrowLeft,
    LucideArrowUpRight,
    LucideExternalLink,
    LucideMaximize,
    LucideX,
    LucideChevronLeft,
    LucideChevronRight,
  ],
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as project) {
      @if (project.verificationPending) {
        <!-- Not published yet: no technical detail is exposed for this project. -->
        <div class="site-container py-24 text-center">
          <p class="font-mono text-xs tracking-[0.18em] text-accent uppercase">{{ i18n.t('projects.subtitle') }}</p>
          <h1 class="mt-4 font-heading text-4xl font-semibold text-foreground">{{ project.name }}</h1>
          <p class="mx-auto mt-6 max-w-md text-sm leading-6 text-muted">{{ i18n.t('projects.caseStudySoon') }}</p>
          <a routerLink="/" fragment="projects" class="button-primary mt-8">{{ i18n.t('nav.projects') }}</a>
        </div>
      } @else {
      <article class="pb-20">
        <header class="project-hero border-b border-border bg-surface/40">
          <div appReveal class="site-container py-14 md:py-20">
            <a routerLink="/" fragment="projects" class="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground">
              <svg lucideArrowLeft class="size-4" aria-hidden="true"></svg>{{ i18n.t('nav.projects') }}
            </a>
            <p class="mt-10 font-mono text-xs tracking-[0.18em] text-accent uppercase">{{ i18n.t('projects.subtitle') }}</p>
            <h1 class="mt-4 max-w-4xl font-heading text-4xl font-semibold tracking-tight text-foreground md:text-6xl">{{ project.name }}</h1>
            <p class="mt-6 max-w-3xl text-lg leading-8 text-muted">{{ i18n.localized(project.summary) }}</p>
            @if (project.verificationPending) {
              <p class="mt-6 inline-block border-l-2 border-accent pl-3 text-sm text-muted">{{ i18n.t('projects.caseStudySoon') }}</p>
            }
          </div>
        </header>

        <div class="site-container grid gap-12 py-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
          <div class="space-y-12">
            @for (section of sections(); track section.title) {
              <section appReveal [appRevealDelay]="$index * 80">
                <h2 class="font-heading text-2xl font-semibold text-foreground">{{ section.title }}</h2>
                <p class="mt-4 leading-8 text-muted">{{ section.body }}</p>
              </section>
            }

            @if (project.functionalities.length) {
              <section appReveal>
                <h2 class="font-heading text-2xl font-semibold text-foreground">{{ i18n.t('project.functionalities') }}</h2>
                <ul class="mt-4 space-y-3">
                  @for (item of project.functionalities; track item.en) {
                    <li class="flex gap-3 text-muted"><span class="mt-2.5 size-1 bg-accent"></span>{{ i18n.localized(item) }}</li>
                  }
                </ul>
              </section>
            }

            @if (project.documents?.length) {
              <section appReveal>
                <h2 class="font-heading text-2xl font-semibold text-foreground">{{ i18n.t('project.documents') }}</h2>
                <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  @for (document of project.documents; track document) {
                    <a [href]="document" target="_blank" rel="noopener noreferrer" class="project-document group block overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-colors hover:border-accent/50">
                      <div class="aspect-[3/4] overflow-hidden bg-background">
                        <img [src]="document" [alt]="project.name" width="300" height="400" loading="lazy" class="project-document-image size-full object-contain" />
                      </div>
                      <span class="flex items-center justify-between gap-2 border-t border-border px-4 py-3 text-sm font-medium text-muted group-hover:text-foreground">
                        {{ documentLabel(document) }}
                        <svg lucideExternalLink class="size-4 shrink-0" aria-hidden="true"></svg>
                      </span>
                    </a>
                  }
                </div>
              </section>
            }

            @if (project.screenshots.length) {
              <section appReveal>
                <h2 class="font-heading text-2xl font-semibold text-foreground">{{ i18n.t('project.gallery') }}</h2>
                <p class="mt-2 text-sm text-muted">{{ i18n.t('project.galleryHint') }}</p>
                <div class="mt-5 grid gap-4 sm:grid-cols-2">
                  @for (screenshot of project.screenshots; track $index) {
                    <button
                      type="button"
                      class="project-gallery-item group relative block aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      (click)="openLightbox($index)"
                      [attr.aria-label]="i18n.t('project.openImage')"
                    >
                      <img [src]="screenshot" [alt]="project.name" width="800" height="450" loading="lazy" class="project-gallery-image size-full object-cover" />
                      <span class="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <svg lucideMaximize class="size-8 text-foreground" aria-hidden="true"></svg>
                      </span>
                    </button>
                  }
                </div>
              </section>
            }
          </div>

          <aside appReveal [appRevealDelay]="150" class="h-fit rounded-[var(--radius-card)] border border-border bg-surface p-6 lg:sticky lg:top-28">
            <h2 class="font-heading text-sm font-semibold tracking-wide text-foreground uppercase">{{ i18n.t('project.stack') }}</h2>
            @if (project.technologies.length) {
              <ul class="mt-5 flex flex-wrap gap-2">
                @for (technology of project.technologies; track technology) {
                  <li class="tech-tag" appReveal [appRevealDelay]="$index * 35">{{ technology }}</li>
                }
              </ul>
            } @else {
              <p class="mt-4 text-sm text-muted">{{ i18n.t('projects.caseStudySoon') }}</p>
            }
            <div class="mt-7 space-y-3 border-t border-border pt-6">
              @if (project.githubUrl) {
                <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer" class="button-secondary brand-github w-full"><app-github-icon [size]="16" />GitHub</a>
              }
              @if (project.demoUrl) {
                <a [href]="project.demoUrl" target="_blank" rel="noopener noreferrer" class="button-primary w-full" appMagnetic><svg lucideExternalLink class="size-4" aria-hidden="true"></svg>{{ i18n.t('project.demo') }}</a>
              }
            </div>
          </aside>
        </div>

        @if (nextProject(); as next) {
          <div class="site-container mt-16">
            <a [routerLink]="['/projects', next.slug]" class="next-project group">
              <span class="next-project-label">{{ i18n.t('project.next') }}</span>
              <span class="next-project-name">
                {{ next.name }}
                <span class="next-project-arrow" aria-hidden="true">
                  <svg lucideArrowUpRight class="size-5"></svg>
                </span>
              </span>
            </a>
          </div>
        }
      </article>

      @if (lightboxPosition(); as position) {
      <!-- Gallery lightbox: enlarge an image, navigate with arrows, wheel, swipe or keyboard. -->
      <div
        class="lightbox"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="i18n.t('project.gallery')"
        tabindex="-1"
        (click)="onBackdropClick($event)"
        (wheel)="onWheel($event)"
        (touchstart)="onTouchStart($event)"
        (touchend)="onTouchEnd($event)"
      >
        <div class="lightbox-bar">
          <p class="lightbox-counter">{{ position }} / {{ project.screenshots.length }}</p>
          <button type="button" class="lightbox-control lightbox-close" (click)="closeLightbox()" [attr.aria-label]="i18n.t('project.lightboxClose')">
            <svg lucideX class="size-5" aria-hidden="true"></svg>
          </button>
        </div>
        <button type="button" class="lightbox-control lightbox-nav lightbox-prev" (click)="prevImage()" [attr.aria-label]="i18n.t('project.lightboxPrev')">
          <svg lucideChevronLeft class="size-7" aria-hidden="true"></svg>
        </button>
        <img class="lightbox-image" [src]="project.screenshots[position - 1]" [alt]="project.name" />
        <button type="button" class="lightbox-control lightbox-nav lightbox-next" (click)="nextImage()" [attr.aria-label]="i18n.t('project.lightboxNext')">
          <svg lucideChevronRight class="size-7" aria-hidden="true"></svg>
        </button>
      </div>
      }
      }
    } @else {
      <div class="site-container py-24">
        <h1 class="font-heading text-4xl font-semibold">{{ i18n.t('project.notFound') }}</h1>
        <a routerLink="/" fragment="projects" class="button-primary mt-8">{{ i18n.t('nav.projects') }}</a>
      </div>
    }
  `,
})
export class ProjectDetailComponent {
  readonly i18n = inject(TranslationService);
  private readonly seo = inject(SeoService);
  private readonly elementRef = inject(ElementRef);
  readonly slug = input.required<string>();
  readonly project = computed(() => projects.find((project) => project.slug === this.slug()));
  readonly nextProject = computed(() => {
    const current = this.project();
    if (!current || current.verificationPending) return null;
    const published = projects.filter((project) => !project.verificationPending);
    const index = published.findIndex((project) => project.slug === current.slug);
    return index >= 0 ? published[(index + 1) % published.length] : null;
  });
  readonly sections = computed(() => {
    const project = this.project();
    if (!project) return [];

    return [
      { title: this.i18n.t('project.introduction'), body: this.i18n.localized(project.introduction) },
      { title: this.i18n.t('project.problem'), body: this.i18n.localized(project.problem) },
      { title: this.i18n.t('project.solution'), body: this.i18n.localized(project.solution) },
      { title: this.i18n.t('project.architecture'), body: this.i18n.localized(project.architecture) },
    ];
  });

  constructor() {
    effect(() => {
      const project = this.project();
      this.i18n.language();
      if (project) this.seo.setProject(project);
    });

    // Move focus into the overlay when it opens (keyboard users).
    effect(() => {
      if (this.lightboxPosition() === null) return;
      const overlay = this.elementRef.nativeElement.querySelector('.lightbox') as HTMLElement | null;
      overlay?.focus();
    });
  }

  /** Bilingual caption for a supporting document (report cover, certificate…). */
  documentLabel(document: string): string {
    return document.includes('attestation')
      ? this.i18n.t('project.documentAttestation')
      : this.i18n.t('project.documentReportCover');
  }

  // ------------------------------------------------------------- lightbox
  // The position is 1-based so a `@if` on the signal is also truthy for the
  // first image (index 0 would be falsy).

  readonly lightboxPosition = signal<number | null>(null);
  private lastWheelAt = 0;
  private touchStartY = 0;

  openLightbox(index: number): void {
    this.lightboxPosition.set(index + 1);
    this.lockScroll(true);
  }

  closeLightbox(): void {
    this.lightboxPosition.set(null);
    this.lockScroll(false);
  }

  nextImage(): void {
    const total = this.project()?.screenshots.length ?? 0;
    this.lightboxPosition.update((position) =>
      position === null || total === 0 ? position : (position % total) + 1,
    );
  }

  prevImage(): void {
    const total = this.project()?.screenshots.length ?? 0;
    this.lightboxPosition.update((position) =>
      position === null || total === 0 ? position : ((position - 2 + total) % total) + 1,
    );
  }

  /** Keyboard: Escape closes, arrows navigate (only while the lightbox is open). */
  onKeydown(event: KeyboardEvent): void {
    if (this.lightboxPosition() === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    else if (event.key === 'ArrowRight') this.nextImage();
    else if (event.key === 'ArrowLeft') this.prevImage();
  }

  /** Wheel / trackpad scrolling moves through the gallery, throttled. */
  onWheel(event: WheelEvent): void {
    if (Math.abs(event.deltaY) < 24) return;
    const now = Date.now();
    if (now - this.lastWheelAt < 500) return;
    this.lastWheelAt = now;
    if (event.deltaY > 0) this.nextImage();
    else this.prevImage();
  }

  /** Touch: a vertical swipe moves to the next / previous image. */
  onTouchStart(event: TouchEvent): void {
    this.touchStartY = event.touches[0]?.clientY ?? 0;
  }

  onTouchEnd(event: TouchEvent): void {
    const delta = this.touchStartY - (event.changedTouches[0]?.clientY ?? 0);
    if (Math.abs(delta) < 50) return;
    if (delta > 0) this.nextImage();
    else this.prevImage();
  }

  /** Clicking the dark backdrop (or the top bar) closes; controls and the image do not. */
  onBackdropClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.closest('button') || target.classList.contains('lightbox-image')) return;
    this.closeLightbox();
  }

  private lockScroll(locked: boolean): void {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = locked ? 'hidden' : '';
  }
}
