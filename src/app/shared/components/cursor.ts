import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

/**
 * Desktop-only cursor companion: a small accent dot with a trailing ring.
 *
 * The native cursor stays available for text fields; on fine pointers the
 * system cursor is hidden everywhere else (see `.custom-cursor-ready` in
 * _utilities.scss). The component is inert on touch devices, on reduced-motion
 * setups and during SSR, so it can never break keyboard or mobile use.
 */
@Component({
  selector: 'app-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div #ring class="cursor-ring" aria-hidden="true"></div>
    <div #dot class="cursor-dot" aria-hidden="true"></div>
  `,
})
export class CursorComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly ring = viewChild<ElementRef<HTMLDivElement>>('ring');
  private readonly dot = viewChild<ElementRef<HTMLDivElement>>('dot');

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const ring = this.ring()?.nativeElement;
      const dot = this.dot()?.nativeElement;
      if (!ring || !dot) return;

      const root = document.documentElement;
      root.classList.add('custom-cursor-ready');

      let targetX = -100;
      let targetY = -100;
      let ringX = -100;
      let ringY = -100;
      let frame = 0;
      let visible = false;

      const paintDot = () => {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(var(--cursor-scale, 1))`;
      };

      const renderRing = () => {
        ringX += (targetX - ringX) * 0.18;
        ringY += (targetY - ringY) * 0.18;
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(var(--cursor-scale, 1))`;

        if (Math.abs(targetX - ringX) > 0.15 || Math.abs(targetY - ringY) > 0.15) {
          frame = requestAnimationFrame(renderRing);
        } else {
          frame = 0;
        }
      };

      const show = () => {
        if (visible) return;
        visible = true;
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      };

      const hide = () => {
        visible = false;
        ring.classList.remove('is-visible');
        dot.classList.remove('is-visible');
      };

      const onPointerMove = (event: PointerEvent) => {
        targetX = event.clientX;
        targetY = event.clientY;
        paintDot();
        show();
        if (!frame) frame = requestAnimationFrame(renderRing);
      };

      const onPointerOver = (event: PointerEvent) => {
        const target = event.target as Element | null;
        const interactive = Boolean(
          target?.closest(
            'a, button, [role="button"], label, select, summary, [data-cursor="hover"]',
          ),
        );
        ring.classList.toggle('is-hover', interactive);
        dot.classList.toggle('is-hover', interactive);
      };

      const onPointerDown = () => ring.classList.add('is-down');
      const onPointerUp = () => ring.classList.remove('is-down');
      const onLeave = () => hide();
      const onEnter = () => show();

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerover', onPointerOver, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
      document.documentElement.addEventListener('pointerenter', onEnter);

      this.destroyRef.onDestroy(() => {
        root.classList.remove('custom-cursor-ready');
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerover', onPointerOver);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        document.documentElement.removeEventListener('pointerenter', onEnter);
      });
    });
  }
}
