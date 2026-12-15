import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LucideCheck,
  LucideCircleAlert,
  LucideCopy,
  LucideMail,
  LucideMessageSquare,
  LucideSend,
  LucideTag,
  LucideUser,
} from '@lucide/angular';
import { portfolioConfig } from '../../core/config/portfolio.config';
import { ContactStatus } from '../../core/models/portfolio.models';
import { githubProfileUrl, linkedInProfileUrl } from '../../core/data/portfolio.data';
import { CONTACT_PROVIDER, ContactProvider } from '../../core/services/contact-provider';
import { TranslationKey } from '../../core/i18n/translations';
import { TranslationService } from '../../core/services/translation.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading';
import { RevealDirective } from '../../shared/directives/reveal';
import { MagneticDirective } from '../../shared/directives/magnetic';
import { GithubIconComponent } from '../../shared/components/icons/github-icon';
import { LinkedinIconComponent } from '../../shared/components/icons/linkedin-icon';

const COOLDOWN_KEY = 'charaf-portfolio-contact-cooldown';
const COOLDOWN_MS = 30_000;
const MAX_MESSAGE_LENGTH = 1000;

/** Display form of a profile URL: linkedin.com/in/… (no protocol). */
function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//, '');
}

@Component({
  selector: 'app-contact',
  imports: [
    SectionHeadingComponent,
    RevealDirective,
    MagneticDirective,
    ReactiveFormsModule,
    GithubIconComponent,
    LinkedinIconComponent,
    LucideCheck,
    LucideCircleAlert,
    LucideCopy,
    LucideMail,
    LucideMessageSquare,
    LucideSend,
    LucideTag,
    LucideUser,
  ],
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
            <div class="contact-availability">
              <span class="hero-status-dot size-2 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
              <div>
                <p class="contact-card-label">{{ i18n.t('contact.availability') }}</p>
                <p class="contact-availability-text">{{ i18n.t('hero.availability') }}</p>
              </div>
            </div>
            <div class="contact-card">
              <a [href]="'mailto:' + contactEmail" class="contact-card-main">
                <span class="contact-card-icon">
                  <svg lucideMail class="size-5" aria-hidden="true"></svg>
                </span>
                <span class="contact-card-text">
                  <span class="contact-card-label">{{ i18n.t('contact.emailLabel') }}</span>
                  <span class="contact-card-value">{{ contactEmail }}</span>
                </span>
              </a>
              <button
                type="button"
                class="icon-button contact-copy-button"
                (click)="copyEmail()"
                [attr.aria-label]="i18n.t('contact.copyEmail')"
                [attr.title]="i18n.t('contact.copyEmail')"
              >
                @if (copied()) {
                  <svg lucideCheck class="size-4 text-accent" aria-hidden="true"></svg>
                } @else {
                  <svg lucideCopy class="size-4" aria-hidden="true"></svg>
                }
              </button>
            </div>
            <p class="contact-copy-status" role="status">{{ copyFeedback() }}</p>

            <a
              [href]="linkedInUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-card brand-linkedin"
            >
              <span class="contact-card-icon">
                <app-linkedin-icon [size]="20" />
              </span>
              <span class="contact-card-text">
                <span class="contact-card-label">LinkedIn</span>
                <span class="contact-card-value">{{ linkedInHandle }}</span>
              </span>
            </a>

            <a
              [href]="githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-card brand-github"
            >
              <span class="contact-card-icon">
                <app-github-icon [size]="20" />
              </span>
              <span class="contact-card-text">
                <span class="contact-card-label">GitHub</span>
                <span class="contact-card-value">{{ githubHandle }}</span>
              </span>
            </a>
          </div>

          <form appReveal [appRevealDelay]="120" [formGroup]="form" (ngSubmit)="submit()" class="contact-form-panel space-y-5" novalidate>
            <!-- Honeypot: hidden from humans, filled only by bots; a filled value silently aborts the send. -->
            <input
              formControlName="website"
              type="text"
              name="website"
              autocomplete="off"
              tabindex="-1"
              aria-hidden="true"
              class="form-honeypot"
            />

            <div class="grid gap-5 sm:grid-cols-2">
              <label class="form-field">
                <span>{{ i18n.t('contact.name') }}</span>
                <span class="form-control">
                  <svg lucideUser class="form-control-icon" aria-hidden="true"></svg>
                  <input
                    formControlName="name"
                    type="text"
                    autocomplete="name"
                    [attr.aria-invalid]="invalid('name')"
                    [attr.aria-describedby]="invalid('name') ? 'contact-name-error' : null"
                  />
                </span>
                @if (invalid('name')) {
                  <small id="contact-name-error" role="alert">{{ i18n.t('contact.required') }}</small>
                }
              </label>

              <label class="form-field">
                <span>{{ i18n.t('contact.email') }}</span>
                <span class="form-control">
                  <svg lucideMail class="form-control-icon" aria-hidden="true"></svg>
                  <input
                    formControlName="email"
                    type="email"
                    autocomplete="email"
                    [attr.aria-invalid]="invalid('email')"
                    [attr.aria-describedby]="invalid('email') ? 'contact-email-error' : null"
                  />
                </span>
                @if (invalid('email')) {
                  <small id="contact-email-error" role="alert">{{ i18n.t('contact.emailInvalid') }}</small>
                }
              </label>
            </div>

            <label class="form-field">
              <span>{{ i18n.t('contact.subject') }}</span>
              <span class="form-control">
                <svg lucideTag class="form-control-icon" aria-hidden="true"></svg>
                <input
                  formControlName="subject"
                  type="text"
                  [attr.aria-invalid]="invalid('subject')"
                  [attr.aria-describedby]="invalid('subject') ? 'contact-subject-error' : null"
                />
              </span>
              @if (invalid('subject')) {
                <small id="contact-subject-error" role="alert">{{ i18n.t('contact.required') }}</small>
              }
            </label>

            <label class="form-field">
              <span>{{ i18n.t('contact.message') }}</span>
              <span class="form-control">
                <svg lucideMessageSquare class="form-control-icon form-control-icon-top" aria-hidden="true"></svg>
                <textarea
                  formControlName="message"
                  rows="6"
                  [attr.aria-invalid]="invalid('message')"
                  [attr.aria-describedby]="messageDescribedBy()"
                ></textarea>
              </span>
              <span class="form-meta">
                @if (messageError(); as errorKey) {
                  <small id="contact-message-error" role="alert">{{ i18n.t(errorKey) }}</small>
                }
                <span
                  id="contact-message-counter"
                  class="form-counter"
                  [attr.aria-label]="i18n.t('contact.counterLabel')"
                >{{ messageLength() }}/{{ maxMessageLength }}</span>
              </span>
            </label>

            @if (submitState() === 'sent') {
              <div class="form-state form-state-success" role="status">
                <span class="form-state-icon">
                  <svg lucideCheck class="size-5" aria-hidden="true"></svg>
                </span>
                <p>{{ feedback() }}</p>
              </div>
            } @else if (submitState() === 'error') {
              <div class="form-state form-state-error" role="alert">
                <span class="form-state-icon">
                  <svg lucideCircleAlert class="size-5" aria-hidden="true"></svg>
                </span>
                <p>{{ feedback() }}</p>
                <button type="button" class="button-secondary form-state-retry" (click)="retry()">
                  {{ i18n.t('contact.retry') }}
                </button>
              </div>
            } @else if (feedback()) {
              <p class="form-status" role="status">{{ feedback() }}</p>
            }

            <button type="submit" class="button-primary" [disabled]="form.invalid || submitting()" appMagnetic>
              @if (submitting()) {
                <span class="spinner" aria-hidden="true"></span>
              } @else {
                <svg lucideSend class="size-4" aria-hidden="true"></svg>
              }
              {{ i18n.t(submitting() ? 'contact.sending' : 'contact.send') }}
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
  readonly githubHandle = stripProtocol(githubProfileUrl);
  readonly linkedInUrl = linkedInProfileUrl;
  readonly linkedInHandle = stripProtocol(linkedInProfileUrl);
  readonly contactEmail = portfolioConfig.contactEmail;
  readonly maxMessageLength = MAX_MESSAGE_LENGTH;
  readonly submitting = signal(false);
  readonly feedback = signal('');
  readonly submitState = signal<ContactStatus | ''>('');
  readonly copied = signal(false);
  readonly copyFeedback = signal('');
  readonly messageLength = signal(0);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly contactProvider: ContactProvider = inject(CONTACT_PROVIDER);

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(MAX_MESSAGE_LENGTH)]],
    // Honeypot — no human ever sees or fills this.
    website: [''],
  });

  constructor() {
    const subscription = this.form.controls.message.valueChanges.subscribe((value) => {
      this.messageLength.set(value.length);
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  invalid(controlName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  /** Message error key, or '' when the field is valid/untouched. */
  messageError(): TranslationKey | '' {
    const control = this.form.controls.message;
    if (!control.invalid || (!control.dirty && !control.touched)) return '';
    return control.hasError('maxlength') ? 'contact.tooLong' : 'contact.minLength';
  }

  messageDescribedBy(): string {
    return this.messageError()
      ? 'contact-message-counter contact-message-error'
      : 'contact-message-counter';
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(portfolioConfig.contactEmail);
      this.copied.set(true);
      this.copyFeedback.set(this.i18n.t('contact.copied'));
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
      this.copyFeedback.set(this.i18n.t('contact.copyError'));
    }
  }

  async submit(): Promise<void> {
    this.form.markAllAsTouched();
    this.feedback.set('');
    this.submitState.set('');
    if (this.form.invalid) return;

    // Honeypot filled → pretend success, send nothing.
    if (this.form.controls.website.value.trim() !== '') {
      this.feedback.set(this.i18n.t('contact.sent'));
      this.submitState.set('sent');
      return;
    }

    if (this.withinCooldown()) {
      this.feedback.set(this.i18n.t('contact.cooldown'));
      return;
    }

    this.submitting.set(true);
    try {
      const result = await this.contactProvider.send(this.form.getRawValue());
      this.feedback.set(result.message);
      this.submitState.set(result.status);
      if (result.status === 'sent' || result.status === 'opened-mail') this.markSent();
    } catch {
      this.feedback.set(this.i18n.t('contact.error'));
      this.submitState.set('error');
    } finally {
      this.submitting.set(false);
    }
  }

  retry(): void {
    void this.submit();
  }

  /** 30 s client cooldown after a successful send, stored in sessionStorage. */
  private withinCooldown(): boolean {
    try {
      const last = Number(sessionStorage.getItem(COOLDOWN_KEY) ?? 0);
      return Date.now() - last < COOLDOWN_MS;
    } catch {
      return false;
    }
  }

  private markSent(): void {
    try {
      sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    } catch {
      /* storage unavailable — the cooldown simply stays disabled */
    }
  }
}