import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { projects } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';
import { ProjectCardComponent } from './project-card';

@Component({
  selector: 'app-projects',
  imports: [SectionHeadingComponent, RevealDirective, ProjectCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="section-shell scroll-mt-20">
      <div class="site-container">
        <app-section-heading
          [eyebrow]="i18n.t('projects.subtitle')"
          [title]="i18n.t('projects.title')"
          [description]="i18n.t('projects.description')"
        />
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          @for (project of projects; track project.slug) {
            <app-project-card
              appReveal
              [appRevealDelay]="($index % 3) * 80"
              [project]="project"
              [index]="$index"
            />
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  readonly i18n = inject(TranslationService);
  readonly projects = projects;
}
