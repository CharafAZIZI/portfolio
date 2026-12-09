import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideExternalLink, LucideMail, LucideSend } from '@lucide/angular';
import { portfolioConfig } from '../../core/config/portfolio.config';
import { githubProfileUrl, linkedInProfileUrl } from '../../core/data/portfolio.data';
import { ContactProvider, LocalContactProvider } from '../../core/services/contact-provider';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';

@Component({
  selector: 'app-contact',
  imports: [SectionHeadingComponent, RevealDirective, ReactiveFormsModule, LucideExternalLink, LucideMail, LucideSend],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section-shell scroll-mt-20">
      <div class="site-container">
        <app-section-heading
          [eyebrow]="i18n.t('contact.subtitle')"
          [title]="i18n.t('contact.title')"
          [description]="i18n.t('contact.description')"
        />
        <div class="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <div appReveal class="flex flex-col gap-3">
            <a [href]="githubUrl" target="_blank" rel="noopener noreferrer" class="contact-link">
              <svg lucideExternalLink class="size-5 text-accent"></svg>GitHub / CharafAZIZI
            </a>
            <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer" class="contact-link">
              <svg lucideExternalLink class="size-5 text-accent"></svg>LinkedIn / Charaf Azizi
            </a>
            <a [href]="'mailto:' + contactEmail" class="contact-link break-all">
              <svg lucideMail class="size-5 shrink-0 text-accent"></svg>{{ contactEmail }}
            </a>
          </div>

          <form appReveal [appRevealDelay]="120" [formGroup]="form" (ngSubmit)="submit()" class="space-y-5" novalidate>
            <div class="grid gap-5 sm:grid-cols-2">
              <label class="form-field">
                <span>{{ i18n.t('contact.name') }}</span>
                <input formControlName="name" type="text" autocomplete="name" [attr.aria-invalid]="invalid('name')" />
                @if (invalid('name')) { <small>{{ i18n.t('contact.required') }}</small> }
              </label>
              <label class="form-field">
                <span>{{ i18n.t('contact.email') }}</span>
                <input formControlName="email" type="email" autocomplete="email" [attr.aria-invalid]="invalid('email')" />
                @if (invalid('email')) { <small>{{ i18n.t('contact.emailInvalid') }}</small> }
              </label>
            </div>
            <label class="form-field">
              <span>{{ i18n.t('contact.subject') }}</span>
              <input formControlName="subject" type="text" [attr.aria-invalid]="invalid('subject')" />
              @if (invalid('subject')) { <small>{{ i18n.t('contact.required') }}</small> }
            </label>
            <label class="form-field">
              <span>{{ i18n.t('contact.message') }}</span>
              <textarea formControlName="message" rows="6" [attr.aria-invalid]="invalid('message')"></textarea>
              @if (invalid('message')) { <small>{{ i18n.t('contact.minLength') }}</small> }
            </label>

            <p class="border-l-2 border-accent/60 pl-3 text-xs leading-5 text-muted">{{ i18n.t('contact.localNotice') }}</p>
            @if (feedback()) {
              <p class="border border-primary/40 bg-surface px-4 py-3 text-sm text-foreground" role="status">{{ feedback() }}</p>
            }
            <button type="submit" class="button-primary" [disabled]="submitting()">
              <svg lucideSend class="size-4"></svg>{{ i18n.t(submitting() ? 'contact.sending' : 'contact.send') }}
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly i18n = inject(TranslationService);
  readonly githubUrl = githubProfileUrl;
  readonly linkedInUrl = linkedInProfileUrl;
  readonly contactEmail = portfolioConfig.contactEmail;
  readonly submitting = signal(false);
  readonly feedback = signal('');
  private readonly formBuilder = inject(FormBuilder);
  private readonly contactProvider: ContactProvider = inject(LocalContactProvider);

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(20)]],
  });

  invalid(controlName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  async submit(): Promise<void> {
    this.form.markAllAsTouched();
    this.feedback.set('');
    if (this.form.invalid) return;

    this.submitting.set(true);
    try {
      const result = await this.contactProvider.send(this.form.getRawValue());
      this.feedback.set(this.i18n.localized(result.message));
    } finally {
      this.submitting.set(false);
    }
  }
}
