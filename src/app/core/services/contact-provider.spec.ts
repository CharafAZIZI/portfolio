import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';

vi.mock('@emailjs/browser', () => ({ send: vi.fn() }));

import { send } from '@emailjs/browser';
import { CONTACT_PROVIDER, EmailJsContactProvider, LocalContactProvider, MailtoContactProvider } from './contact-provider';
import { portfolioConfig } from '../config/portfolio.config';
import { ContactMessage } from '../models/portfolio.models';

const message: ContactMessage = {
  name: 'Recruiter Test',
  email: 'recruiter@example.com',
  subject: 'Internship opportunity',
  message: 'This is a validation test message with enough detail.',
};

const sendMock = vi.mocked(send);

describe('contact provider selection', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('selects the provider that matches the configuration', () => {
    const { serviceId, templateId, publicKey } = portfolioConfig.emailjs;
    const configured = Boolean(serviceId && templateId && publicKey);
    const provider = TestBed.inject(CONTACT_PROVIDER);
    expect(provider instanceof (configured ? EmailJsContactProvider : MailtoContactProvider)).toBe(true);
  });

  it('keeps the local provider for unit tests without pretending delivery', async () => {
    const provider = TestBed.inject(LocalContactProvider);
    const result = await provider.send(message);
    expect(result.status).toBe('opened-mail');
    expect(result.message).toContain('No email provider is configured');
  });
});

describe('EmailJsContactProvider', () => {
  let provider: EmailJsContactProvider;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    provider = TestBed.inject(EmailJsContactProvider);
    sendMock.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('reports a sent message when EmailJS resolves', async () => {
    sendMock.mockResolvedValue({ status: 200, text: 'OK' });

    const result = await provider.send(message);

    expect(result.status).toBe('sent');
    expect(sendMock).toHaveBeenCalledWith(
      portfolioConfig.emailjs.serviceId,
      portfolioConfig.emailjs.templateId,
      { name: message.name, email: message.email, subject: message.subject, message: message.message },
      { publicKey: portfolioConfig.emailjs.publicKey },
    );
  });

  it('reports an error when EmailJS rejects', async () => {
    sendMock.mockRejectedValue(new Error('boom'));

    const result = await provider.send(message);

    expect(result.status).toBe('error');
  });

  it('reports an error when the call exceeds the 15s timeout', async () => {
    vi.useFakeTimers();
    sendMock.mockReturnValue(new Promise(() => {}) as Promise<never>);

    const pending = provider.send(message);
    await vi.advanceTimersByTimeAsync(15_000);
    const result = await pending;

    expect(result.status).toBe('error');
  });
});