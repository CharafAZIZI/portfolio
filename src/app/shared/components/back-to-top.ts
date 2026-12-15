import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import { TranslationService } from '../../core/services/translation.service';

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Floating return-to-top control with a scroll-progress ring.
 * Appears after the first viewport, stays out of the way otherwise, and
 * respects reduced-motion preferences when scrolling back.
 */
@Component({
  selector: 'app-back-to-top',
  imports: [LucideArrowUp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <button
        type="button"
        class="back-to-top"
        (click)="scrollToTop()"
        [attr.aria-label]="i18n.t('footer.backToTop')"
      >
        <svg class="back-to-top-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle class="back-to-top-track" cx="22" cy="22" [attr.r]="radius" />
          <circle
            class="back-to-top-progress"
            cx="22"
            cy="22"
            [attr.r]="radius"
            [attr.stroke-dasharray]="circumference"
            [attr.stroke-dashoffset]="dashOffset()"
          />
        </svg>
        <svg lucideArrowUp class="size-4" aria-hidden="true"></svg>
      </button>
    }
  `,
})
export class BackToTopComponent {
  readonly i18n = inject(TranslationService);
  readonly radius = RING_RADIUS;
  readonly circumference = RING_CIRCUMFERENCE;

  readonly progress = signal(0);
  readonly visible = signal(false);
  readonly dashOffset = computed(
    () => RING_CIRCUMFERENCE * (1 - this.progress()),
  );

  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      let frame = 0;

      const update = () => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio =
          maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        this.progress.set(ratio);
        this.visible.set(window.scrollY > window.innerHeight * 0.6);
      };

      const onScroll = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      update();

      this.destroyRef.onDestroy(() => {
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }

  scrollToTop(): void {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
