import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCalendarDays, LucideMapPin } from '@lucide/angular';
import { githubProfileUrl, linkedInProfileUrl } from '../../core/data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';
import { GithubIconComponent } from '../../shared/components/icons/github-icon';
import { LinkedinIconComponent } from '../../shared/components/icons/linkedin-icon';
import { TechIconComponent } from '../../shared/components/icons/tech-icon';
import { MagneticDirective } from '../../shared/directives/magnetic';
import { PointerParallaxDirective } from '../../shared/directives/pointer-parallax';
import { SpotlightDirective } from '../../shared/directives/spotlight';

const HERO_STACK = ['Angular', 'Spring Boot', 'ASP.NET Core', 'Python'] as const;

@Component({
  selector: 'app-hero',
  imports: [
    RouterLink,
    GithubIconComponent,
    LinkedinIconComponent,
    TechIconComponent,
    MagneticDirective,
    PointerParallaxDirective,
    SpotlightDirective,
    LucideArrowRight,
    LucideCalendarDays,
    LucideMapPin,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="hero" appSpotlight class="hero-spotlight relative overflow-hidden border-b border-border">
      <div class="hero-pointer-glow absolute inset-0" aria-hidden="true"></div>
      <div appPointerParallax [appPointerParallaxDepth]="12" class="hero-grid absolute inset-0" aria-hidden="true"></div>
      <div class="hero-glow absolute" aria-hidden="true"></div>
      <div class="site-container relative grid min-h-[calc(100svh-4.5rem)] items-center gap-14 py-14 lg:grid-cols-[1.35fr_0.65fr] lg:py-16">
        <div class="max-w-4xl">
          <div class="hero-enter mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-xs font-medium text-muted" style="--stagger: 0">
            <span class="hero-status-dot size-2 rounded-full bg-accent" aria-hidden="true"></span>
            {{ i18n.t('hero.eyebrow') }}
          </div>

          <h1 class="font-heading text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
            <span class="hero-line" style="--stagger: 1">
              <span class="hero-line-text">Charaf</span>
            </span>
            <span class="hero-line" style="--stagger: 2">
              <span class="hero-line-text"><span class="hero-name">Azizi.</span></span>
            </span>
          </h1>

          <p class="hero-enter mt-7 max-w-2xl font-heading text-lg font-medium leading-8 text-foreground md:text-xl" style="--stagger: 3">
            {{ i18n.t('hero.title') }}
          </p>
          <p class="hero-enter mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg" style="--stagger: 4">
            {{ i18n.t('hero.description') }}
          </p>

          <div class="hero-enter mt-7 flex flex-wrap gap-3 text-sm text-muted" style="--stagger: 5">
            <span class="inline-flex items-center gap-2"><svg lucideMapPin class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('common.location') }}</span>
            <span class="inline-flex items-center gap-2"><svg lucideCalendarDays class="size-4 text-accent" aria-hidden="true"></svg>{{ i18n.t('hero.availability') }}</span>
          </div>

          <div class="hero-enter mt-9 flex flex-wrap items-center gap-3" style="--stagger: 6">
            <a [routerLink]="['/']" fragment="projects" class="button-primary group" appMagnetic>
              {{ i18n.t('hero.explore') }}
              <svg lucideArrowRight class="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true"></svg>
            </a>
            <a [routerLink]="['/']" fragment="contact" class="button-secondary" appMagnetic>{{ i18n.t('hero.contact') }}</a>
            <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="icon-button brand-github ml-1" aria-label="GitHub — Charaf Azizi" appMagnetic [appMagneticStrength]="0.2">
              <app-github-icon [size]="20" />
            </a>
            <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="icon-button brand-linkedin" aria-label="LinkedIn — Charaf Azizi" appMagnetic [appMagneticStrength]="0.2">
              <app-linkedin-icon [size]="20" />
            </a>
          </div>
        </div>

        <!-- Floating stack badges around the animated brand mark (no photo) -->
        <div appPointerParallax [appPointerParallaxDepth]="20" class="hero-enter hero-orbit relative mx-auto hidden aspect-square w-full max-w-[22rem] md:block lg:mx-0" style="--stagger: 4" aria-hidden="true">
          <div class="orbit-glow"></div>
          <div class="orbit-ring"></div>
          <div class="orbit-logo">
            <svg viewBox="0 0 32 32" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M13 11.5A5.5 5.5 0 1 0 13 20.5" />
              <path d="M17.4 22 20.6 10 23.8 22" />
              <path d="M18.7 17.8h3.8" />
            </svg>
          </div>
          <span class="orbit-badge orbit-badge-1"><app-tech-icon [name]="HERO_STACK[0]"></app-tech-icon>{{ HERO_STACK[0] }}</span>
          <span class="orbit-badge orbit-badge-2"><app-tech-icon [name]="HERO_STACK[1]"></app-tech-icon>{{ HERO_STACK[1] }}</span>
          <span class="orbit-badge orbit-badge-3"><app-tech-icon [name]="HERO_STACK[2]"></app-tech-icon>ASP.NET</span>
          <span class="orbit-badge orbit-badge-4"><app-tech-icon [name]="HERO_STACK[3]"></app-tech-icon>{{ HERO_STACK[3] }}</span>
        </div>
      </div>
      <div class="hero-enter absolute inset-x-0 bottom-6 z-10 flex justify-center" style="--stagger: 7" aria-hidden="true">
        <span class="scroll-cue">
          <span class="scroll-mouse">
            <span class="scroll-wheel"></span>
          </span>
          {{ i18n.t('hero.scrollCue') }}
        </span>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly HERO_STACK = HERO_STACK;
}
