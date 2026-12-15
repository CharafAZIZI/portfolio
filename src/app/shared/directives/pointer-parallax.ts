import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
} from '@angular/core';

/**
 * Pointer parallax for decorative layers only (hero grid, orbit, glows).
 *
 * Writes `--parallax-x` / `--parallax-y` from the normalised pointer position;
 * the consuming CSS applies the transform. Never attach this to text: the
 * effect is reserved for ambient backdrops. Disabled on touch and for users
 * who prefer reduced motion.
 */
@Directive({
  selector: '[appPointerParallax]',
})
export class PointerParallaxDirective {
  /** Maximum travel in pixels at the viewport edge. */
  readonly depth = input(14, { alias: 'appPointerParallaxDepth' });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const element = this.host.nativeElement;
      element.classList.add('pointer-parallax');

      let frame = 0;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      const render = () => {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        element.style.setProperty('--parallax-x', `${currentX.toFixed(2)}px`);
        element.style.setProperty('--parallax-y', `${currentY.toFixed(2)}px`);

        if (
          Math.abs(targetX - currentX) > 0.02 ||
          Math.abs(targetY - currentY) > 0.02
        ) {
          frame = requestAnimationFrame(render);
        } else {
          frame = 0;
        }
      };

      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };

      const onPointerMove = (event: PointerEvent) => {
        const depth = this.depth();
        targetX = (event.clientX / window.innerWidth - 0.5) * depth;
        targetY = (event.clientY / window.innerHeight - 0.5) * depth;
        schedule();
      };

      const reset = () => {
        targetX = 0;
        targetY = 0;
        schedule();
      };

      const view = element.ownerDocument.defaultView;
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', reset);
      view?.addEventListener('blur', reset, { passive: true });

      this.destroyRef.onDestroy(() => {
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('pointerleave', reset);
        view?.removeEventListener('blur', reset);
      });
    });
  }
}
