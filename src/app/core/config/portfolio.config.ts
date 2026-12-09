export interface PortfolioPublicConfig {
  readonly portfolioUrl: string;
  readonly contactEmail: string;
  readonly contactProvider: 'local' | 'http';
  readonly contactApiUrl: string;
}

/**
 * Public build-time configuration. Angular does not automatically expose .env
 * values to browser code. Keep every value here safe to publish.
 */
export const portfolioConfig: PortfolioPublicConfig = {
  portfolioUrl: '',
  contactEmail: 'azizicharaf@outlook.com',
  contactProvider: 'local',
  contactApiUrl: '',
};
