import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMenu, LucideMoon, LucideSun, LucideX } from '@lucide/angular';
import { Language } from '../core/models/portfolio.models';
import { ThemeService } from '../core/services/theme.service';
import { TranslationService } from '../core/services/translation.service';
import { MagneticDirective } from '../shared/directives/magnetic';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, MagneticDirective, LucideMenu, LucideMoon, LucideSun, LucideX],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="site-header sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md"
      [class.navbar-scrolled]="scrolled()"
    >
      <nav class="site-container site-header-inner flex items-center justify-between gap-4" [attr.aria-label]="i18n.t('nav.mainLabel')">
        <a routerLink="/" class="group flex items-center gap-3" aria-label="Charaf Azizi — Home">
          <span class="brand-logo">
            <span class="brand-logo-inner">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M13 11.5A5.5 5.5 0 1 0 13 20.5" />
                <path d="M17.4 22 20.6 10 23.8 22" />
                <path d="M18.7 17.8h3.8" />
              </svg>
            </span>
          </span>
          <span class="hidden font-heading text-[0.95rem] leading-tight font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent sm:block">
            Charaf Azizi
          </span>
        </a>

        <div class="nav-links hidden items-center gap-1 lg:flex">
          @for (item of navItems; track item.fragment) {
            <a
              [routerLink]="['/']"
              [fragment]="item.fragment"
              class="nav-link"
              [class.nav-link-active]="activeSection() === item.fragment"
              [attr.aria-current]="activeSection() === item.fragment ? 'location' : null"
              (click)="closeMenu()"
            >
              {{ i18n.t(item.label) }}
            </a>
          }
        </div>

        <div class="flex items-center gap-2">
          <label class="sr-only" for="language-select">{{ i18n.t('nav.language') }}</label>
          <select
            id="language-select"
            class="h-10 rounded-[var(--radius-control)] border border-border bg-surface px-2 text-xs font-semibold text-foreground"
            [value]="i18n.language()"
            (change)="onLanguageChange($event)"
            [attr.aria-label]="i18n.t('nav.language')"
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>

          <button
            type="button"
            class="icon-button"
            (click)="theme.toggleTheme()"
            [attr.aria-label]="i18n.t(theme.isDark() ? 'nav.themeLight' : 'nav.themeDark')"
            appMagnetic
            [appMagneticStrength]="0.16"
          >
            @if (theme.isDark()) {
              <svg lucideSun class="theme-icon size-4" aria-hidden="true"></svg>
            } @else {
              <svg lucideMoon class="theme-icon size-4" aria-hidden="true"></svg>
            }
          </button>

          <button
            type="button"
            #menuToggle
            class="icon-button lg:hidden"
            (click)="menuOpen.update((open) => !open)"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobile-navigation"
            [attr.aria-label]="i18n.t(menuOpen() ? 'nav.closeMenu' : 'nav.openMenu')"
          >
            @if (menuOpen()) {
              <svg lucideX class="size-5" aria-hidden="true"></svg>
            } @else {
              <svg lucideMenu class="size-5" aria-hidden="true"></svg>
            }
          </button>
        </div>
      </nav>

      @if (menuOpen()) {
        <div id="mobile-navigation" class="mobile-navigation border-t border-border bg-surface lg:hidden" [class.menu-closing]="menuClosing()">
          <div class="site-container flex flex-col py-4">
            @for (item of navItems; track item.fragment) {
              <a
                [routerLink]="['/']"
                [fragment]="item.fragment"
                class="mobile-nav-link border-b border-border/60 py-4 text-sm font-medium text-foreground last:border-0"
                [style.--i]="$index"
                (click)="closeMenu()"
              >
                <span>{{ i18n.t(item.label) }}</span>
                <span class="mobile-nav-index" aria-hidden="true">0{{ $index + 1 }}</span>
              </a>
            }
            <div class="mobile-nav-foot">
              <span class="hero-status-dot size-2 rounded-full bg-accent" aria-hidden="true"></span>
              <span>{{ i18n.t('hero.availability') }}</span>
            </div>
          </div>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly theme = inject(ThemeService);
  readonly i18n = inject(TranslationService);
  readonly menuOpen = signal(false);
  readonly menuClosing = signal(false);
  readonly activeSection = signal('');
  readonly scrolled = signal(false);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly menuToggle = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');
  readonly navItems = [
    { fragment: 'hero', label: 'nav.home' },
    { fragment: 'about', label: 'nav.about' },
    { fragment: 'experience', label: 'nav.experience' },
    { fragment: 'projects', label: 'nav.projects' },
    { fragment: 'skills', label: 'nav.skills' },
    { fragment: 'education', label: 'nav.education' },
    { fragment: 'contact', label: 'nav.contact' },
  ] as const;

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    // Highlight the nav link of the section currently in view. Browser-only;
    // without JS every link simply stays in its default state.
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.activeSection.set(entry.target.id);
          }
        },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
      );

      for (const item of this.navItems) {
        const section = document.getElementById(item.fragment);
        if (section) observer.observe(section);
      }

      this.destroyRef.onDestroy(() => observer.disconnect());

      // The header gains a stronger surface once the page leaves the hero.
      let scrollFrame = 0;
      const onScroll = () => {
        if (scrollFrame) return;
        scrollFrame = requestAnimationFrame(() => {
          scrollFrame = 0;
          this.scrolled.set(window.scrollY > 16);
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      this.destroyRef.onDestroy(() => {
        if (scrollFrame) cancelAnimationFrame(scrollFrame);
        window.removeEventListener('scroll', onScroll);
      });

      // Escape closes the mobile menu and returns focus to the toggle button.
      const onKeydown = (event: KeyboardEvent) => {
        if (event.key !== 'Escape' || !this.menuOpen()) return;
        event.preventDefault();
        this.closeMenu();
        this.menuToggle()?.nativeElement.focus();
      };
      document.addEventListener('keydown', onKeydown);
      this.destroyRef.onDestroy(() => document.removeEventListener('keydown', onKeydown));
    });
  }

  onLanguageChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'en' || value === 'fr') {
      this.i18n.setLanguage(value as Language);
    }
  }

  closeMenu(): void {
    if (!this.menuOpen() || this.menuClosing()) return;
    // Let the close animation play before the menu leaves the DOM.
    this.menuClosing.set(true);
    setTimeout(() => {
      this.menuOpen.set(false);
      this.menuClosing.set(false);
    }, 180);
  }
}
