import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideBlocks, LucideBrainCircuit, LucideCode2, LucideDownload, LucideEye, LucideNetwork } from '@lucide/angular';
import { aboutParagraphs, cvDocumentUrl } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-about',
  imports: [SectionHeadingComponent, RevealDirective, LucideBlocks, LucideBrainCircuit, LucideCode2, LucideDownload, LucideEye, LucideNetwork],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section-shell scroll-mt-20">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('about.subtitle')" [title]="i18n.t('about.title')" />
        <div class="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div appReveal class="space-y-5 text-base leading-8 text-muted md:text-lg">
            @for (paragraph of paragraphs; track paragraph.en) {
              <p>{{ i18n.localized(paragraph) }}</p>
            }
          </div>
          <div class="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-border bg-border sm:grid-cols-2">
            @for (focus of focusAreas; track focus.title.en) {
              <div appReveal [appRevealDelay]="$index * 90" class="bg-surface p-6">
                @switch (focus.icon) {
                  @case ('code') { <svg lucideCode2 class="mb-5 size-6 text-accent" aria-hidden="true"></svg> }
                  @case ('ai') { <svg lucideBrainCircuit class="mb-5 size-6 text-accent" aria-hidden="true"></svg> }
                  @case ('architecture') { <svg lucideBlocks class="mb-5 size-6 text-accent" aria-hidden="true"></svg> }
                  @case ('systems') { <svg lucideNetwork class="mb-5 size-6 text-accent" aria-hidden="true"></svg> }
                }
                <h3 class="font-heading text-base font-semibold text-foreground">{{ i18n.localized(focus.title) }}</h3>
                <p class="mt-2 text-sm leading-6 text-muted">{{ i18n.localized(focus.description) }}</p>
              </div>
            }
          </div>
        </div>

        <div appReveal class="mt-12 flex flex-wrap gap-3">
          <a [href]="cvDocumentUrl" download="CV_Azizi_Charaf.pdf" class="button-primary">
            <svg lucideDownload class="size-4" aria-hidden="true"></svg>{{ i18n.t('nav.downloadCv') }}
          </a>
          <a [href]="cvDocumentUrl" target="_blank" rel="noopener noreferrer" class="button-secondary">
            <svg lucideEye class="size-4" aria-hidden="true"></svg>{{ i18n.t('nav.viewCv') }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly i18n = inject(TranslationService);
  readonly paragraphs = aboutParagraphs;
  readonly cvDocumentUrl = cvDocumentUrl;
  readonly focusAreas = [
    {
      icon: 'code',
      iconClass: 'text-accent',
      title: { en: 'Full Stack Development', fr: 'Développement Full Stack' },
      description: { en: 'End-to-end web application engineering.', fr: 'Ingénierie d’applications web de bout en bout.' },
    },
    {
      icon: 'ai',
      iconClass: 'text-accent',
      title: { en: 'AI Integration', fr: 'Intégration IA' },
      description: { en: 'Practical intelligent application stacks.', fr: 'Stacks d’applications intelligentes et pratiques.' },
    },
    {
      icon: 'architecture',
      iconClass: 'text-accent',
      title: { en: 'Software Architecture', fr: 'Architecture logicielle' },
      description: { en: 'Maintainable systems and clear boundaries.', fr: 'Systèmes maintenables et responsabilités claires.' },
    },
    {
      icon: 'systems',
      iconClass: 'text-accent',
      title: { en: 'Microservices', fr: 'Microservices' },
      description: { en: 'API-driven, service-oriented design.', fr: 'Conception orientée services et API.' },
    },
  ] as const;
}
