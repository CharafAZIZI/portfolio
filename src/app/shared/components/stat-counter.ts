import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, PLATFORM_ID, afterNextRender, computed, inject, input, signal } from '@angular/core';

const COUNT_DURATION_MS = 900;

/**
 * Credibility counter: counts from 0 to its value once scrolled into view.
 * SSR and no-JS visitors (and reduced-motion users) render the final number
 * immediately; the count-up only runs in the browser. Tabular numerals keep
 * the width stable, so there is no layout shift.
 */
@Component({
  selector: 'app-stat-counter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="stat-value">{{ shown() }}</span>`,
})
export class StatCounterComponent {
  readonly value = input.required<number>();

  /** null until the browser animation takes over; then the live count. */
  private readonly display = signal<number | null>(null);
  readonly shown = computed(() => this.display() ?? this.value());

  private readonly platformId = inject(PLATFORM_ID);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    afterNextRender(() => {
      if (reduced) return;
      // Reset before the first paint: visitors see the count-up, never a flash.
      this.display.set(0);

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.disconnect();
            this.animateTo();
          }
        },
        { threshold: 0.4 },
      );
      observer.observe(this.host.nativeElement);
    });
  }

  private animateTo(): void {
    const target = this.value();
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / COUNT_DURATION_MS, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      this.display.set(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
      else this.display.set(target);
    };

    requestAnimationFrame(step);
  }
}