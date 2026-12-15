import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideBlocks, LucideBrainCircuit, LucideCode2, LucideDownload, LucideEye, LucideNetwork } from '@lucide/angular';
import { TranslationKey } from '../../core/i18n/translations';
import { aboutParagraphs, cvDocumentUrl, experiences, projects, skillCategories } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';
import { SpotlightDirective } from '../../shared/directives/spotlight';
import { MagneticDirective } from '../../shared/directives/magnetic';
import { StatCounterComponent } from '../../shared/components/stat-counter';

@Component({
  selector: 'app-about',
  imports: [SectionHeadingComponent, RevealDirective, SpotlightDirective, MagneticDirective, StatCounterComponent, LucideBlocks, LucideBrainCircuit, LucideCode2, LucideDownload, LucideEye, LucideNetwork],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section-shell scroll-mt-20">
      <div class="site-container">
        <app-section-heading [eyebrow]="i18n.t('about.subtitle')" [title]="i18n.t('about.title')" />
        <div appReveal class="about-status">
          <span class="hero-status-dot size-2 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
          <span>{{ i18n.t('hero.availability') }}</span>
        </div>
        <div class="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div appReveal class="space-y-5 text-base leading-8 text-muted md:text-lg">
            @for (paragraph of paragraphs; track paragraph.en) {
              <p>{{ i18n.localized(paragraph) }}</p>
            }
          </div>
          <div appReveal [appRevealDelay]="120" class="about-photo">
            <div class="portrait-glow" aria-hidden="true"></div>
            <div class="portrait-frame">
              <div class="portrait-inner aspect-[4/5]">
                <picture>
                  <source
                    type="image/avif"
                    srcset="images/charaf-azizi-portrait-400.avif 400w, images/charaf-azizi-portrait-800.avif 800w, images/charaf-azizi-portrait-1200.avif 1200w"
                    sizes="(min-width: 1024px) 320px, 85vw"
                  />
                  <source
                    type="image/webp"
                    srcset="images/charaf-azizi-portrait-400.webp 400w, images/charaf-azizi-portrait-800.webp 800w, images/charaf-azizi-portrait-1200.webp 1200w"
                    sizes="(min-width: 1024px) 320px, 85vw"
                  />
                  <img
                    src="images/charaf-azizi-portrait-800.jpg"
                    [alt]="i18n.t('hero.portraitAlt')"
                    width="800"
                    height="800"
                    sizes="(min-width: 1024px) 320px, 85vw"
                    class="size-full object-cover"
                  />
                </picture>
                <span class="portrait-chip">
                  <span class="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
                  {{ i18n.t('common.location') }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div appReveal class="about-stats">
          @for (stat of stats; track stat.labelKey) {
            <div class="stat-item">
              <app-stat-counter [value]="stat.value" />
              <span class="stat-label">{{ i18n.t(stat.labelKey) }}</span>
            </div>
          }
        </div>

        <!-- Focus areas as horizontal boxes, below the counters -->
        <div class="focus-grid">
          @for (focus of focusAreas; track focus.title.en) {
            <div appReveal [appRevealDelay]="$index * 80" appSpotlight class="focus-card spotlight-card">
              <span class="focus-icon">
                @switch (focus.icon) {
                  @case ('code') { <svg lucideCode2 class="size-5" aria-hidden="true"></svg> }
                  @case ('ai') { <svg lucideBrainCircuit class="size-5" aria-hidden="true"></svg> }
                  @case ('architecture') { <svg lucideBlocks class="size-5" aria-hidden="true"></svg> }
                  @case ('systems') { <svg lucideNetwork class="size-5" aria-hidden="true"></svg> }
                }
              </span>
              <h3 class="font-heading text-base font-semibold text-foreground">{{ i18n.localized(focus.title) }}</h3>
              <p class="mt-2 text-sm leading-6 text-muted">{{ i18n.localized(focus.description) }}</p>
            </div>
          }
        </div>

        <div class="mt-12 flex flex-wrap justify-center gap-3">
          <a [href]="cvDocumentUrl" download="CV_Azizi_Charaf.pdf" class="button-primary" appMagnetic>
            <svg lucideDownload class="size-4" aria-hidden="true"></svg>{{ i18n.t('nav.downloadCv') }}
          </a>
          <a [href]="cvDocumentUrl" target="_blank" rel="noopener noreferrer" class="button-secondary" appMagnetic>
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
  /** All values derive from portfolio.data.ts — nothing invented. */
  readonly stats: readonly { value: number; labelKey: TranslationKey }[] = [
    { value: projects.length, labelKey: 'about.statProjects' },
    { value: experiences.length, labelKey: 'about.statInternships' },
    { value: skillCategories.reduce((total, category) => total + category.skills.length, 0), labelKey: 'about.statTechnologies' },
    // The biography states "fifth-year Computer Engineering student".
    { value: 5, labelKey: 'about.statYear' },
  ];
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
