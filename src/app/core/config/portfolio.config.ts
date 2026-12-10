import { localOverrides } from './local.config';

export interface PortfolioPublicConfig {
  readonly portfolioUrl: string;
  readonly contactEmail: string;
  readonly contactProvider: 'local' | 'http';
  readonly contactApiUrl: string;
  /**
   * EmailJS (browser SDK, no backend). The public key is safe to publish by
   * design; service/template IDs are not secrets. When all three values are
   * empty the contact form falls back to opening the visitor's mail client.
   * Real values live in the git-ignored .env file (see scripts/sync-env.mjs).
   */
  readonly emailjs: {
    readonly serviceId: string;
    readonly templateId: string;
    readonly publicKey: string;
  };
}

/**
 * Public build-time configuration. The defaults below ship in the repository;
 * environment values from .env (or CI variables) override them at build time
 * through the generated, git-ignored ./local.config.
 */
export const portfolioConfig: PortfolioPublicConfig = {
  portfolioUrl: '',
  contactEmail: 'azizicharaf@outlook.com',
  contactProvider: 'local',
  contactApiUrl: '',
  emailjs: {
    serviceId: '',
    templateId: '',
    publicKey: '',
  },
  ...localOverrides,
};