import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideGraduationCap } from '@lucide/angular';
import { education } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-education',
  imports: [SectionHeadingComponent, RevealDirective, LucideGraduationCap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="section-shell scroll-mt-20">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('education.subtitle')" [title]="i18n.t('education.title')" />
        <div class="border-t border-border">
          @for (item of education; track item.school) {
            <article appReveal [appRevealDelay]="$index * 80" class="grid gap-4 border-b border-border py-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8">
              <span class="grid size-11 place-items-center rounded-[var(--radius-control)] border border-border bg-surface text-primary"><svg lucideGraduationCap class="size-5" aria-hidden="true"></svg></span>
              <div>
                <h3 class="font-heading text-xl font-semibold text-foreground">{{ item.school }}</h3>
                <p class="mt-1 text-sm leading-6 text-muted">{{ i18n.localized(item.degree) }}</p>
              </div>
              <p class="font-mono text-sm text-accent">{{ item.period }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  readonly i18n = inject(TranslationService);
  readonly education = education;
}
