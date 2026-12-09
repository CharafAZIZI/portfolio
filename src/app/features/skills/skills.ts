import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skillCategories } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-skills',
  imports: [SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section-shell scroll-mt-20 border-y border-border bg-surface/40">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('skills.subtitle')" [title]="i18n.t('skills.title')" />
        <div class="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-border bg-border md:grid-cols-2 xl:grid-cols-5">
          @for (category of categories; track category.id) {
            <article appReveal [appRevealDelay]="$index * 70" class="bg-background p-6">
              <p class="font-mono text-xs text-accent">0{{ $index + 1 }}</p>
              <h3 class="mt-4 font-heading text-lg font-semibold text-foreground">{{ i18n.localized(category.label) }}</h3>
              <ul class="mt-5 space-y-3">
                @for (skill of category.skills; track skill) {
                  <li class="flex items-center gap-2.5 text-sm text-muted"><span class="size-1 bg-primary" aria-hidden="true"></span>{{ skill }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly i18n = inject(TranslationService);
  readonly categories = skillCategories;
}
