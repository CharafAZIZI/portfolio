import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUpRight } from '@lucide/angular';
import { Project, ProjectKind } from '../../core/models/portfolio.models';
import { TranslationService } from '../../core/services/translation.service';
import { SpotlightDirective } from '../../shared/directives/spotlight';

/**
 * Editorial project card: a real preview when screenshots exist, a generated
 * monogram cover otherwise. The whole card is clickable through a stretched
 * link; pending case studies remain browsable but not navigable.
 */
@Component({
  selector: 'app-project-card',
  imports: [RouterLink, LucideArrowUpRight, SpotlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article
      appSpotlight
      class="project-card spotlight-card group"
      [class.project-card-pending]="project().verificationPending"
    >
      <div class="project-media">
        @if (cover(); as cover) {
          <img
            [src]="cover"
            [alt]="project().name"
            width="800"
            height="500"
            loading="lazy"
            decoding="async"
          />
        } @else {
          <div class="project-cover" aria-hidden="true">
            <span class="project-cover-grid"></span>
            <span class="project-cover-mark">{{ initials() }}</span>
            <span class="project-cover-rule"></span>
            <span class="project-cover-rule"></span>
            <span class="project-cover-rule"></span>
          </div>
        }

        <span class="project-media-shade" aria-hidden="true"></span>

        <div class="project-media-tags">
          @if (kindLabel()) {
            <span class="project-kind">{{ kindLabel() }}</span>
          }
          <span
            class="status-badge"
            [class.status-badge-active]="!project().verificationPending"
            [class.status-badge-progress]="project().verificationPending"
          >
            {{ i18n.t(project().verificationPending ? 'projects.statusInProgress' : 'projects.statusActive') }}
          </span>
        </div>

        <span class="project-index" aria-hidden="true">0{{ index() + 1 }}</span>
      </div>

      <div class="project-card-body">
        <h3 class="font-heading text-2xl font-semibold tracking-tight text-foreground">
          {{ project().name }}
        </h3>

        @if (i18n.localized(project().summary)) {
          <p class="mt-3 text-sm leading-6 text-muted">{{ i18n.localized(project().summary) }}</p>
        }

        @if (project().technologies.length) {
          <ul class="mt-5 flex flex-wrap gap-2">
            @for (technology of project().technologies.slice(0, 5); track technology) {
              <li class="tech-tag">{{ technology }}</li>
            }
            @if (project().technologies.length > 5) {
              <li class="tech-tag">+{{ project().technologies.length - 5 }}</li>
            }
          </ul>
        }

        @if (project().verificationPending) {
          <p class="project-card-disabled mt-auto pt-6" aria-disabled="true">
            {{ i18n.t('projects.caseStudySoon') }}
          </p>
        } @else {
          <a
            [routerLink]="['/projects', project().slug]"
            class="project-card-link mt-auto pt-6"
          >
            <span>{{ i18n.t('projects.viewCase') }}</span>
            <span class="project-card-arrow" aria-hidden="true">
              <svg lucideArrowUpRight class="size-4"></svg>
            </span>
            <span class="sr-only">— {{ project().name }}</span>
          </a>
        }
      </div>
    </article>
  `,
})
export class ProjectCardComponent {
  readonly i18n = inject(TranslationService);

  readonly project = input.required<Project>();
  readonly index = input(0);

  readonly cover = computed(() => this.project().screenshots[0] ?? '');
  readonly initials = computed(() => {
    const words = this.project()
      .name.replace(/\(.*?\)/g, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return words
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? '')
      .join('');
  });

  readonly kindLabel = computed(() => this.labelFor(this.project().kind));

  private labelFor(kind: ProjectKind): string {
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
        return '';
    }
  }
}
