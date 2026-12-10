import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject } from '@angular/core';

/**
 * Pointer-follow spotlight for `[appSpotlight]` cards. Sets `--mx` / `--my`
 * (pixel coordinates) from pointermove and parks the glow off-canvas on
 * pointerleave. Browser-only: server HTML and JS-disabled visitors keep the
 * plain card. The radial-gradient layer lives in _utilities.scss, gated by
 * `@media (hover: hover)` so touch devices never pay for it.
 */
@Directive({
  selector: '[appSpotlight]',
})
export class SpotlightDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      const element = this.host.nativeElement;

      const park = () => {
        element.style.setProperty('--mx', '-999px');
        element.style.setProperty('--my', '-999px');
      };

      park();

      element.addEventListener('pointermove', (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        element.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });

      element.addEventListener('pointerleave', park);
    });
  }
}