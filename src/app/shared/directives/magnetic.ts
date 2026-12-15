import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { DestroyRef } from '@angular/core';

const MAX_OFFSET_PX = 9;

/**
 * Subtle magnetic pull for buttons and social links.
 *
 * Sets `--magnet-x` / `--magnet-y` from the pointer position, capped at ±9px.
 * The CSS `translate` property (see `.magnetic` in _utilities.scss) composes
 * with the existing hover transforms, so buttons keep their step-and-press
 * behaviour. Disabled for touch, reduced motion and SSR.
 */
@Directive({
  selector: '[appMagnetic]',
})
export class MagneticDirective {
  /** 0–1 multiplier; 0.28 keeps the pull perceptible without being gimmicky. */
  readonly strength = input(0.28, { alias: 'appMagneticStrength' });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const element = this.host.nativeElement;
      element.classList.add('magnetic');

      const set = (x: number, y: number) => {
        element.style.setProperty('--magnet-x', `${x.toFixed(1)}px`);
        element.style.setProperty('--magnet-y', `${y.toFixed(1)}px`);
      };

      const reset = () => set(0, 0);

      const onPointerMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const x = (event.clientX - rect.left - rect.width / 2) * this.strength();
        const y = (event.clientY - rect.top - rect.height / 2) * this.strength();
        set(
          Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, x)),
          Math.max(-MAX_OFFSET_PX, Math.min(MAX_OFFSET_PX, y)),
        );
      };

      const view = element.ownerDocument.defaultView;
      element.addEventListener('pointermove', onPointerMove, { passive: true });
      element.addEventListener('pointerleave', reset);
      element.addEventListener('blur', reset);
      view?.addEventListener('blur', reset, { passive: true });
      reset();

      this.destroyRef.onDestroy(() => {
        element.removeEventListener('pointermove', onPointerMove);
        element.removeEventListener('pointerleave', reset);
        element.removeEventListener('blur', reset);
        view?.removeEventListener('blur', reset);
      });
    });
  }
}
