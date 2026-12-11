import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideExternalLink } from '@lucide/angular';
import { projects } from '../../core/data/portfolio.data';
import { SeoService } from '../../core/services/seo.service';
import { TranslationService } from '../../core/services/translation.service';
import { RevealDirective } from '../../shared/directives/reveal';
import { GithubIconComponent } from '../../shared/components/icons/github-icon';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, RevealDirective, GithubIconComponent, LucideArrowLeft, LucideExternalLink],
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
        <header class="border-b border-border bg-surface/40">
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

            @if (project.screenshots.length) {
              <section appReveal>
                <h2 class="font-heading text-2xl font-semibold text-foreground">{{ i18n.t('project.gallery') }}</h2>
                <div class="mt-5 grid gap-4 sm:grid-cols-2">
                  @for (screenshot of project.screenshots; track screenshot) {
                    <div class="aspect-video overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
                      <img [src]="screenshot" [alt]="project.name" width="800" height="450" loading="lazy" class="size-full object-cover" />
                    </div>
                  }
                </div>
              </section>
            }

            @if (project.documents?.length) {
              <section appReveal>
                <h2 class="font-heading text-2xl font-semibold text-foreground">{{ i18n.t('project.documents') }}</h2>
                <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  @for (document of project.documents; track document) {
                    <a [href]="document" target="_blank" rel="noopener noreferrer" class="group block overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-colors hover:border-accent/50">
                      <div class="aspect-[3/4] overflow-hidden bg-background">
                        <img [src]="document" [alt]="project.name" width="300" height="400" loading="lazy" class="size-full object-contain" />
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
                <a [href]="project.demoUrl" target="_blank" rel="noopener noreferrer" class="button-primary w-full"><svg lucideExternalLink class="size-4" aria-hidden="true"></svg>{{ i18n.t('project.demo') }}</a>
              }
            </div>
          </aside>
        </div>
      </article>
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
  readonly slug = input.required<string>();
  readonly project = computed(() => projects.find((project) => project.slug === this.slug()));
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
  }

  /** Bilingual caption for a supporting document (report cover, certificate…). */
  documentLabel(document: string): string {
    return document.includes('attestation')
      ? this.i18n.t('project.documentAttestation')
      : this.i18n.t('project.documentReportCover');
  }
}
