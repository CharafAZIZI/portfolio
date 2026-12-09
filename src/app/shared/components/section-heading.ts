import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-10 max-w-3xl md:mb-14">
      <p class="mb-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">{{ eyebrow() }}</p>
      <h2 class="font-heading text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
        {{ title() }}
      </h2>
      @if (description()) {
        <p class="mt-4 text-base leading-7 text-muted md:text-lg">{{ description() }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input('');
}
