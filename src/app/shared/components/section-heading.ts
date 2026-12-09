import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal';

@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div appReveal class="mb-10 max-w-3xl md:mb-14">
      <p class="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
        <span class="h-px w-8 bg-accent" aria-hidden="true"></span>{{ eyebrow() }}
      </p>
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
