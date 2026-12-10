import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject } from '@angular/core';

const MAX_TILT_DEG = 6;

/**
 * Pointer-follow tilt for the hero portrait. Sets `--tilt-x` / `--tilt-y`
 * (rotateX/rotateY in degrees, capped at ±6deg) from pointermove and resets
 * them on pointerleave. The CSS transform itself lives in _animations.scss,
 * gated by `@media (hover: hover) and (prefers-reduced-motion: no-preference)`.
 * Browser-only: SSR and JS-disabled pages keep the default 0deg state.
 */
@Directive({
  selector: '[appTilt]',
})
export class TiltDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      const element = this.host.nativeElement;

      element.addEventListener('pointermove', (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
        const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.setProperty('--tilt-y', `${(offsetX * MAX_TILT_DEG).toFixed(2)}deg`);
        element.style.setProperty('--tilt-x', `${(-offsetY * MAX_TILT_DEG).toFixed(2)}deg`);
      });

      element.addEventListener('pointerleave', () => {
        element.style.setProperty('--tilt-x', '0deg');
        element.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
}