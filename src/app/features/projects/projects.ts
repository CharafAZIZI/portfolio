import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUpRight } from '@lucide/angular';
import { projects } from '../../core/data/portfolio.data';
import { ProjectKind } from '../../core/models/portfolio.models';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';
import { SpotlightDirective } from '../../shared/directives/spotlight';

@Component({
  selector: 'app-projects',
  imports: [SectionHeadingComponent, RevealDirective, SpotlightDirective, RouterLink, LucideArrowUpRight],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="section-shell scroll-mt-20">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('projects.subtitle')" [title]="i18n.t('projects.title')" />
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          @for (project of projects; track project.slug) {
            <article appReveal [appRevealDelay]="($index % 3) * 90" appSpotlight class="project-card spotlight-card group">
              <div class="mb-6 flex items-start justify-between gap-4">
                <span class="flex items-center gap-2">
                  @if (kindLabel(project.kind)) {
                    <span class="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted uppercase">{{ kindLabel(project.kind) }}</span>
                  }
                  <span
                    class="status-badge"
                    [class.status-badge-active]="!project.verificationPending"
                    [class.status-badge-progress]="project.verificationPending"
                  >{{ i18n.t(project.verificationPending ? 'projects.statusInProgress' : 'projects.statusActive') }}</span>
                </span>
                <span class="font-mono text-xs text-muted/60">0{{ $index + 1 }}</span>
              </div>
              <h3 class="font-heading text-2xl font-semibold tracking-tight text-foreground">{{ project.name }}</h3>
              @if (i18n.localized(project.summary)) {
                <p class="mt-4 flex-1 text-sm leading-6 text-muted">{{ i18n.localized(project.summary) }}</p>
              }
              @if (project.technologies.length) {
                <ul class="mt-5 flex flex-wrap gap-2">
                  @for (technology of project.technologies.slice(0, 5); track technology) {
                    <li class="tech-tag" appReveal [appRevealDelay]="$index * 35">{{ technology }}</li>
                  }
                  @if (project.technologies.length > 5) {
                    <li class="tech-tag">+{{ project.technologies.length - 5 }}</li>
                  }
                </ul>
              }
              @if (project.verificationPending) {
                <!-- Access disabled: the case study is not published yet. -->
                <p class="project-card-disabled mt-7" aria-disabled="true">
                  {{ i18n.t('projects.caseStudySoon') }}
                </p>
              } @else {
                <a [routerLink]="['/projects', project.slug]" class="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                  {{ i18n.t('projects.viewCase') }}<svg lucideArrowUpRight class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true"></svg>
                  <span class="sr-only">— {{ project.name }}</span>
                </a>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  readonly i18n = inject(TranslationService);
  readonly projects = projects;

  kindLabel(kind: ProjectKind): string {
    switch (kind) {
      case 'stage':
        return this.i18n.t('projects.stage');
      case 'pfa':
        return this.i18n.t('projects.pfa');
      case 'professional':
        return this.i18n.t('projects.professional');
      case 'academic':
        return this.i18n.t('projects.academic');
      case 'personal':
        return this.i18n.t('projects.personal');
      case 'unverified':
        // Unverified classification is never advertised on the public card.
        return '';
    }
  }
}
