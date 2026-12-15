import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideMapPin } from '@lucide/angular';
import { experiences } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-experience',
  imports: [SectionHeadingComponent, RevealDirective, LucideMapPin],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="hairline-y section-shell relative scroll-mt-20 bg-surface/40">
      <div class="site-container">
        <app-section-heading
          [eyebrow]="i18n.t('experience.subtitle')"
          [title]="i18n.t('experience.title')"
          [description]="i18n.t('experience.description')"
        />
        <div appReveal class="timeline-line relative ml-2 pl-7 md:ml-4 md:pl-12">
          @for (experience of experiences; track experience.id) {
            <article appReveal [appRevealDelay]="$index * 90" class="experience-entry relative pb-10 last:pb-0">
              <span class="timeline-dot absolute top-2 -left-[2.05rem] size-2.5 border-2 border-background bg-primary md:-left-[3.3rem]" aria-hidden="true"></span>
              <div class="experience-card">
                <div class="grid gap-5 lg:grid-cols-[15rem_1fr] lg:gap-10">
                  <div class="experience-meta">
                    <p class="font-mono text-xs leading-5 tracking-wide text-accent">{{ i18n.localized(experience.period) }}</p>
                    <p class="mt-2 inline-flex items-center gap-1.5 text-xs text-muted"><svg lucideMapPin class="size-3.5" aria-hidden="true"></svg>{{ experience.location }}</p>
                    <span class="experience-index" aria-hidden="true">0{{ $index + 1 }}</span>
                  </div>
                  <div class="min-w-0 max-w-3xl">
                    @if (experience.image) {
                      <!-- Optional visual per experience (screenshot, logo, team photo…). -->
                      <img
                        class="experience-image mb-5 aspect-[16/9] w-full max-w-md rounded-xl border border-border bg-surface object-cover"
                        [src]="experience.image"
                        [alt]="experience.organization"
                        loading="lazy"
                        decoding="async"
                      />
                    }
                    <h3 class="font-heading text-xl font-semibold text-foreground md:text-2xl">{{ i18n.localized(experience.role) }}</h3>
                    <p class="mt-1 text-sm font-medium text-primary">{{ experience.organization }}</p>
                    <p class="mt-4 leading-7 text-muted">{{ i18n.localized(experience.context) }}</p>
                    <ul class="mt-4 space-y-2">
                      @for (contribution of experience.contributions; track contribution.en) {
                        <li class="flex gap-3 text-sm leading-6 text-muted"><span class="mt-2.5 size-1 shrink-0 bg-accent" aria-hidden="true"></span>{{ i18n.localized(contribution) }}</li>
                      }
                    </ul>
                    <ul class="mt-5 flex flex-wrap gap-2" [attr.aria-label]="'Technologies'">
                      @for (technology of experience.technologies; track technology) {
                        <li class="tech-tag" appReveal [appRevealDelay]="$index * 35">{{ technology }}</li>
                      }
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly i18n = inject(TranslationService);
  readonly experiences = experiences;
}
