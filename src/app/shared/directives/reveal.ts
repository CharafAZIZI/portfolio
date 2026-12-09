import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject, input } from '@angular/core';

/**
 * One-shot scroll reveal for `[appReveal]` elements.
 *
 * SSR-safe by construction: the directive only touches the DOM in the browser,
 * and the hiding styles require `html.js-motion` (added by the inline script in
 * `index.html`). Server-rendered HTML and JS-disabled visitors therefore always
 * see fully visible content. The observer disconnects after the first reveal.
 *
 * Usage: `<article appReveal [appRevealDelay]="$index * 90">` — the delay is a
 * transition-delay in milliseconds used for small staggers.
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective {
  readonly revealDelay = input(0, { alias: 'appRevealDelay' });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      const element = this.host.nativeElement;
      element.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);
      element.classList.add('reveal');

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            element.classList.add('is-revealed');
            observer.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );

      observer.observe(element);
    });
  }
}
